import { Navigation } from "@/components/navigation"
import { ProjectGrid } from "@/components/project-grid"

const mediaProjects = [
  {
    id: 7,
    title: "서울역 미디어아트 | 창 너머, 경계 없는 여행",
    thumbnail: "/thumbnails/seoul-station.webp",
    videoUrl: "https://youtu.be/zcrHx63cShw",
    description: "2026 stART 코레일유통 미디어아트 청년작가 공모전 입상작 · 서울역 합성 시뮬레이션",
  },
  {
    id: 6,
    title: "KT-OOH",
    thumbnail: "/thumbnails/KT-OOH.jpg",
    videoUrl: "https://youtu.be/lYk-szrsYdA",
    description: "Animation & Fx",
  },
  {
    id: 1,
    title: "Gravity Journey",
    thumbnail: "/thumbnails/gravity-journey.webp",
    videoUrl: "https://youtu.be/B6kN8zqa5cE",
    description: "All Parts · AI Character Rendering",
  },
  {
    id: 2,
    title: "Gravity Room EP.01",
    thumbnail: "/thumbnails/gravity-room.webp",
    videoUrl: "https://youtu.be/rGYjPK-_hOw",
    description: "All Parts · Full AI Rendering",
  },
  {
    id: 3,
    title: "신용회복위원회",
    thumbnail: "/thumbnails/ccrs.webp",
    videoUrl: "https://youtu.be/RZ1X5f-PhVk",
    description: "Animation & FX",
  },
  {
    id: 4,
    title: "GARMIN",
    thumbnail: "/thumbnails/garmin.webp",
    videoUrl: "https://youtube.com/shorts/6MciZpGCW5s",
    description: "All Parts",
  },
  {
    id: 5,
    title: "Sunrift",
    thumbnail: "/thumbnails/sunrift.webp",
    videoUrl: "https://youtube.com/shorts/-Rtf2hEaCN0",
    description: "All Parts",
  },
]

export default function MediaArtPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation />
      <main className="pt-20">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <h1 className="text-4xl md:text-5xl font-light mb-4 text-white">Media Art &amp; Anamorphic</h1>
          <p className="text-lg text-gray-300 mb-12 max-w-2xl">
            Media façades, anamorphic displays and digital installations.
          </p>
          <ProjectGrid projects={mediaProjects} />
        </div>
      </main>
    </div>
  )
}
