import React, { useState } from "react";
import "./App.css";

function App() {
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [videoId, setVideoId] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  // Extract video ID from YouTube URL
  const extractVideoId = (url) => {
    const patterns = [
      /(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/,
      /youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/,
      /youtube\.com\/v\/([a-zA-Z0-9_-]{11})/,
    ];

    for (let pattern of patterns) {
      const match = url.match(pattern);
      if (match) {
        return match[1];
      }
    }
    return null;
  };

  const handleExtract = () => {
    setError("");
    setSuccess(false);

    if (!youtubeUrl.trim()) {
      setError("Please enter a YouTube URL");
      return;
    }

    const id = extractVideoId(youtubeUrl);
    if (!id) {
      setError("Invalid YouTube URL. Please check and try again.");
      return;
    }

    setVideoId(id);
    setSuccess(true);
  };

  const downloadThumbnail = (quality, filename) => {
    const url = getThumbnailUrl(quality);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const getThumbnailUrl = (quality) => {
    const qualities = {
      maxres: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`,
      sddefault: `https://img.youtube.com/vi/${videoId}/sddefault.jpg`,
      hq: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
      mq: `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`,
      default: `https://img.youtube.com/vi/${videoId}/default.jpg`,
    };
    return qualities[quality];
  };

  const handleClear = () => {
    setYoutubeUrl("");
    setVideoId("");
    setError("");
    setSuccess(false);
  };

  return (
    <div className="App">
      <div className="container">
        <h1>🎬 YouTube Thumbnail Extractor</h1>
        <p className="subtitle">
          Extract high-quality thumbnails from any YouTube video
        </p>

        <div className="input-section">
          <div className="input-group">
            <input
              type="text"
              placeholder="Paste your YouTube URL here... (e.g., https://www.youtube.com/watch?v=dQw4w9WgXcQ)"
              value={youtubeUrl}
              onChange={(e) => setYoutubeUrl(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleExtract()}
              className="url-input"
            />
            <button onClick={handleExtract} className="btn-primary">
              ✨ Extract Thumbnails
            </button>
          </div>

          {error && <div className="error-message">❌ {error}</div>}
        </div>

        {success && videoId && (
          <div className="results-section">
            <div className="thumbnails-grid">
              <div className="thumbnail-card">
                <div className="thumbnail-quality">Max Resolution</div>
                <img
                  src={getThumbnailUrl("maxres")}
                  alt="Max Resolution Thumbnail"
                  className="thumbnail-image"
                  onError={(e) => {
                    e.target.style.display = "none";
                    e.target.nextElementSibling.style.display = "block";
                  }}
                />
                <div className="thumbnail-fallback" style={{ display: "none" }}>
                  Not Available
                </div>
                <div className="thumbnail-info">1280 × 720px</div>
                <button
                  onClick={() =>
                    downloadThumbnail("maxres", "thumbnail-maxres.jpg")
                  }
                  className="btn-download"
                >
                  📥 Download
                </button>
              </div>

              <div className="thumbnail-card">
                <div className="thumbnail-quality">SD Default</div>
                <img
                  src={getThumbnailUrl("sddefault")}
                  alt="SD Default Thumbnail"
                  className="thumbnail-image"
                  onError={(e) => {
                    e.target.style.display = "none";
                    e.target.nextElementSibling.style.display = "block";
                  }}
                />
                <div className="thumbnail-fallback" style={{ display: "none" }}>
                  Not Available
                </div>
                <div className="thumbnail-info">640 × 480px</div>
                <button
                  onClick={() =>
                    downloadThumbnail("sddefault", "thumbnail-sddefault.jpg")
                  }
                  className="btn-download"
                >
                  📥 Download
                </button>
              </div>

              <div className="thumbnail-card">
                <div className="thumbnail-quality">High Quality</div>
                <img
                  src={getThumbnailUrl("hq")}
                  alt="High Quality Thumbnail"
                  className="thumbnail-image"
                  onError={(e) => {
                    e.target.style.display = "none";
                    e.target.nextElementSibling.style.display = "block";
                  }}
                />
                <div className="thumbnail-fallback" style={{ display: "none" }}>
                  Not Available
                </div>
                <div className="thumbnail-info">480 × 360px</div>
                <button
                  onClick={() => downloadThumbnail("hq", "thumbnail-hq.jpg")}
                  className="btn-download"
                >
                  📥 Download
                </button>
              </div>

              <div className="thumbnail-card">
                <div className="thumbnail-quality">Medium Quality</div>
                <img
                  src={getThumbnailUrl("mq")}
                  alt="Medium Quality Thumbnail"
                  className="thumbnail-image"
                  onError={(e) => {
                    e.target.style.display = "none";
                    e.target.nextElementSibling.style.display = "block";
                  }}
                />
                <div className="thumbnail-fallback" style={{ display: "none" }}>
                  Not Available
                </div>
                <div className="thumbnail-info">320 × 180px</div>
                <button
                  onClick={() => downloadThumbnail("mq", "thumbnail-mq.jpg")}
                  className="btn-download"
                >
                  📥 Download
                </button>
              </div>

              <div className="thumbnail-card">
                <div className="thumbnail-quality">Default</div>
                <img
                  src={getThumbnailUrl("default")}
                  alt="Default Thumbnail"
                  className="thumbnail-image"
                  onError={(e) => {
                    e.target.style.display = "none";
                    e.target.nextElementSibling.style.display = "block";
                  }}
                />
                <div className="thumbnail-fallback" style={{ display: "none" }}>
                  Not Available
                </div>
                <div className="thumbnail-info">120 × 90px</div>
                <button
                  onClick={() =>
                    downloadThumbnail("default", "thumbnail-default.jpg")
                  }
                  className="btn-download"
                >
                  📥 Download
                </button>
              </div>
            </div>

            <button onClick={handleClear} className="btn-secondary">
              🔄 Extract Another
            </button>
          </div>
        )}

        {!success && !videoId && (
          <div className="info-section">
            <h2>How to Use</h2>
            <div className="steps">
              <div className="step">
                <div className="step-number">1</div>
                <div className="step-content">
                  <h3>Paste YouTube URL</h3>
                  <p>Enter any YouTube video URL in the input field</p>
                </div>
              </div>
              <div className="step">
                <div className="step-number">2</div>
                <div className="step-content">
                  <h3>Extract Thumbnails</h3>
                  <p>
                    Click the extract button to get all available thumbnail
                    qualities
                  </p>
                </div>
              </div>
              <div className="step">
                <div className="step-number">3</div>
                <div className="step-content">
                  <h3>Download</h3>
                  <p>
                    Choose your preferred quality and download the thumbnail
                    image
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
