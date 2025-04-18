import React, { useState } from "react";
import { createFFmpeg, fetchFile } from "@ffmpeg/ffmpeg";

const ffmpeg = createFFmpeg({ log: true });

const Mp4ToWebpConverter = () => {
  const [ready, setReady] = useState(false);
  const [video, setVideo] = useState(null);
  const [webpUrl, setWebpUrl] = useState(null);
  const [converting, setConverting] = useState(false);

  const loadFFmpeg = async () => {
    if (!ffmpeg.isLoaded()) {
      await ffmpeg.load();
      setReady(true);
    }
  };

  const convertToWebp = async () => {
    setConverting(true);
    await loadFFmpeg();

    ffmpeg.FS("writeFile", "input.mp4", await fetchFile(video));

    await ffmpeg.run(
      "-i",
      "input.mp4",
      "-ss",
      "00:00:01",
      "-vframes",
      "1",
      "-vf",
      "scale=320:-1",
      "output.webp"
    );

    const data = ffmpeg.FS("readFile", "output.webp");
    const url = URL.createObjectURL(new Blob([data.buffer], { type: "image/webp" }));
    setWebpUrl(url);
    setConverting(false);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Convert MP4 to WEBP</h2>
      <input type="file" accept="video/mp4" onChange={(e) => setVideo(e.target.files[0])} />
      {video && <button onClick={convertToWebp}>Convert</button>}
      {converting && <p>Converting...</p>}
      {webpUrl && (
        <div>
          <p>Download your WEBP:</p>
          <a href={webpUrl} download="converted.webp">Download WEBP</a>
          <br />
          <img src={webpUrl} alt="webp result" width={200} />
        </div>
      )}
    </div>
  );
};

export default Mp4ToWebpConverter;
