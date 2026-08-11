import assert from "node:assert/strict";
import { access, readFile, readdir } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

async function readJson(relativePath) {
  const contents = await readFile(path.join(projectRoot, relativePath), "utf8");
  return JSON.parse(contents);
}

const [site, memories, gallery, playlist, questions, finale] = await Promise.all([
  readJson("src/data/content/site.json"),
  readJson("src/data/content/memories.json"),
  readJson("src/data/content/gallery.json"),
  readJson("src/data/content/playlist.json"),
  readJson("src/data/content/questions.json"),
  readJson("src/data/content/finale.json"),
]);

test("active content uses the approved identity and canonical date", () => {
  assert.equal(site.demo, false);
  assert.equal(site.title, "Cá & Hói | Our Love Story");
  assert.equal(site.relationshipStartDate, "2024-08-19");
  assert.deepEqual(
    site.couple.map((person) => person.displayName),
    ["Cá", "Hói"],
  );
  assert.equal(site.signatureNickname, finale.signature);
});

test("timeline contains fifteen memories across two chapters", () => {
  assert.equal(memories.chapters.length, 2);
  assert.equal(memories.memories.length, 15);

  const chapterIds = new Set(memories.chapters.map((chapter) => chapter.id));
  const memoryIds = new Set(memories.memories.map((memory) => memory.id));
  const mediaCounts = memories.memories.map((memory) => 1 + memory.images.length);

  assert.equal(memoryIds.size, memories.memories.length);
  assert.ok(mediaCounts.includes(1));
  assert.ok(mediaCounts.includes(2));
  assert.ok(mediaCounts.includes(3));
  assert.equal(
    memories.memories.filter((memory) => memory.tone === "difficult").length,
    1,
  );

  for (const memory of memories.memories) {
    assert.ok(chapterIds.has(memory.chapter));
    assert.ok(memory.date.length > 0);
    assert.ok(memory.title.length > 0);
    assert.ok(memory.shortDescription.length > 0);
  }
});

test("gallery contains 25 valid optimized images reused by the timeline", async () => {
  assert.equal(gallery.items.length, 25);

  const galleryIds = new Set(gallery.items.map((item) => item.id));
  const timelineIds = memories.memories.flatMap((memory) => [
    memory.coverImage,
    ...memory.images,
  ]);

  assert.equal(galleryIds.size, gallery.items.length);
  assert.equal(new Set(timelineIds).size, 25);
  for (const mediaId of timelineIds) assert.ok(galleryIds.has(mediaId));

  for (const item of gallery.items) {
    assert.match(item.src, /^\/media\/images\/[a-z0-9-]+\.webp$/);
    assert.ok(item.alt.length > 0);
    assert.ok(item.width > 0 && item.height > 0);
    assert.equal(item.aspectRatio, `${item.width} / ${item.height}`);
    await access(path.join(projectRoot, "public", item.src.slice(1)));
  }

  const imageFiles = (await readdir(path.join(projectRoot, "public/media/images"))).filter(
    (filename) => filename.endsWith(".webp"),
  );
  assert.equal(imageFiles.length, 25);
});

test("four interactive questions resolve in both directions without scoring", () => {
  assert.equal(questions.questions.length, 4);
  const memoryById = new Map(
    memories.memories.map((memory) => [memory.id, memory]),
  );

  for (const question of questions.questions) {
    const memory = memoryById.get(question.memoryId);
    assert.ok(memory);
    assert.equal(memory.questionId, question.id);
    assert.equal(question.choices.length, 3);
    assert.equal("correctAnswer" in question, false);
    assert.equal("score" in question, false);

    const choiceIds = new Set(question.choices.map((choice) => choice.id));
    assert.equal(choiceIds.size, question.choices.length);
    for (const choice of question.choices) {
      assert.ok(choice.label.length > 0);
      assert.ok(choice.response.length > 0);
    }
  }
});

test("music, playlist, poster and final video use approved local assets", async () => {
  assert.equal(playlist.backgroundTrack.title, "");
  assert.equal(playlist.backgroundTrack.artist, "");
  assert.equal(playlist.tracks.length, 4);
  assert.ok(playlist.tracks.every((track) => track.href === null));

  for (const source of [
    playlist.backgroundTrack.src,
    finale.video.src,
    finale.video.poster.src,
  ]) {
    assert.ok(source?.startsWith("/"));
    await access(path.join(projectRoot, "public", source.slice(1)));
  }

  assert.equal(finale.video.showTitle, false);
  assert.equal(finale.video.poster.width, 1920);
  assert.equal(finale.video.poster.height, 1080);
});

test("the application imports only the real content dataset", async () => {
  const contentLayer = await readFile(
    path.join(projectRoot, "src/lib/content.ts"),
    "utf8",
  );
  assert.doesNotMatch(contentLayer, /@\/data\/demo\//);
  assert.match(contentLayer, /@\/data\/content\/site\.json/);
});

test("active content has no placeholder copy or missing required source", async () => {
  const activeFiles = [
    "site.json",
    "memories.json",
    "gallery.json",
    "playlist.json",
    "questions.json",
    "finale.json",
  ];
  const contents = (
    await Promise.all(
      activeFiles.map((filename) =>
        readFile(path.join(projectRoot, "src/data/content", filename), "utf8"),
      ),
    )
  ).join("\n");

  assert.doesNotMatch(
    contents,
    /placeholder|đang cập nhật|sẽ được bổ sung|minh họa|Kỷ niệm \d{2}/i,
  );
  assert.doesNotMatch(contents, /"src"\s*:\s*null/);
  assert.doesNotMatch(contents, /\/media\/placeholders\//);
});

test("global music architecture still contains one audio element", async () => {
  const musicProvider = await readFile(
    path.join(projectRoot, "src/components/music/MusicProvider.tsx"),
    "utf8",
  );
  const layout = await readFile(
    path.join(projectRoot, "src/app/layout.tsx"),
    "utf8",
  );

  assert.equal(musicProvider.match(/<audio\b/g)?.length ?? 0, 1);
  assert.equal(layout.match(/<AppProviders\b/g)?.length ?? 0, 1);
  assert.match(musicProvider, /pauseForVideo/);
  assert.match(musicProvider, /resumeAfterVideo/);
  assert.match(musicProvider, /if \(!track\.src \|\| !audio\)/);
  assert.match(musicProvider, /status === "unavailable"/);
});

test("motion surfaces retain reduced-motion fallbacks", async () => {
  const motionFiles = [
    "src/app/globals.css",
    "src/components/opening/OpeningExperience.module.css",
    "src/components/story/StoryTimeline.module.css",
    "src/components/gallery/GalleryExperience.module.css",
    "src/components/music/MusicProvider.module.css",
    "src/components/finale/FinaleExperience.module.css",
    "src/components/providers/HeartCursor.module.css",
  ];

  for (const relativePath of motionFiles) {
    const contents = await readFile(path.join(projectRoot, relativePath), "utf8");
    assert.match(
      contents,
      /@media \(prefers-reduced-motion: reduce\)/,
      `${relativePath} must define a reduced-motion fallback.`,
    );
  }
});
