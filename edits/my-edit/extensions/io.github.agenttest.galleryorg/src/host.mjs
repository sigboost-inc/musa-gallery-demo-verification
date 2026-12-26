export default function register(musa) {
  musa.implementCommand("ext.io.github.agenttest.galleryorg.hello", async () => ({ text: "gallery org agent-test v3" }));
}
