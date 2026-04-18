interface ProjectVideoProps {
  url: string;
}

function getEmbedUrl(url: string): string | null {
  // YouTube
  const ytMatch = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  if (ytMatch) return `https://www.youtube.com/embed/${ytMatch[1]}`;

  // Facebook video
  if (url.includes("facebook.com")) {
    return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false&width=800`;
  }

  return null;
}

export default function ProjectVideo({ url }: ProjectVideoProps) {
  if (!url) return null;

  const embedUrl = getEmbedUrl(url);
  if (!embedUrl) return null;

  const isFacebook = url.includes("facebook.com");

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="section-label mb-3">Video</p>
        <h2 className="font-display text-3xl font-bold text-forest-900 mb-10">
          Watch the Story
        </h2>
        <div className={`relative w-full overflow-hidden shadow-xl ${isFacebook ? "aspect-video" : "aspect-video"}`}>
          <iframe
            src={embedUrl}
            className="absolute inset-0 w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            title="Project video"
          />
        </div>
      </div>
    </section>
  );
}
