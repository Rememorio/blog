(() => {
  const demo = document.querySelector(".paste-demo");
  const body = demo.querySelector("select");
  const marker = demo.querySelector("input");
  const output = demo.querySelector("output");

  function showReads() {
    const frame = Number(body.value) + (marker.checked ? 86 : 0) + 12;
    // Count CR in the input, but stop as soon as a read contains the end marker.
    const reads = [];
    for (let offset = 0; offset < frame; offset += 1024) {
      reads.push(Math.min(1024, frame + 1 - offset));
    }
    const unread = frame % 1024 === 0 ? 1 : 0;
    output.value = document.documentElement.lang === "zh-CN"
      ? `粘贴帧 ${frame} B，各次读取 [${reads.join(", ")}] B，未读 ${unread} B。`
      : `Frame ${frame} B · Reads [${reads.join(", ")}] B · Unread ${unread} B`;
  }

  demo.addEventListener("change", showReads);
  showReads();
  demo.hidden = false;
})();
