interface TikTokEmbedProps {
  embed_url: string
  title: string
}

export default function TikTokEmbed({ embed_url, title }: TikTokEmbedProps) {
  return (
    <div className="w-full flex justify-center">
      <div style={{ width: '325px', height: '740px' }} className="rounded-xl overflow-hidden">
        <iframe
          src={embed_url}
          title={title}
          allowFullScreen
          allow="encrypted-media"
          className="w-full h-full border-0"
        />
      </div>
    </div>
  )
}
