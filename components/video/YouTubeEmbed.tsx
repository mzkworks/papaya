interface YouTubeEmbedProps {
  embed_url: string
  title: string
}

export default function YouTubeEmbed({ embed_url, title }: YouTubeEmbedProps) {
  return (
    <div className="aspect-video w-full rounded-xl overflow-hidden bg-black">
      <iframe
        src={`${embed_url}?autoplay=0&rel=0&modestbranding=1`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="w-full h-full"
      />
    </div>
  )
}
