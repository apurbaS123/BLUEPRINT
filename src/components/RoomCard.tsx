import { Link } from 'react-router'

import { PROJECTS, type Room } from '../portfolio'
import { Photo } from './Photo'
import { SaveButton } from './SaveButton'

export function RoomCard({ room }: { room: Room }) {
  const project = PROJECTS.find((p) => p.slug === room.project)!
  return (
    <article className="group relative">
      <Link to={`/portfolio/${project.slug}#${room.id}`} className="block focus-visible:outline-offset-4">
        <Photo name={room.image} className="aspect-[3/2]" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          imgClassName="transition-transform duration-700 group-hover:scale-[1.035]" />
        <div className="mt-4 flex items-baseline justify-between gap-3">
          <h3 className="text-[21px] font-medium tracking-[-0.03em]">{room.name}</h3>
          <span className="label-sm shrink-0 text-muted">{room.views.length} {room.views.length === 1 ? 'view' : 'views'}</span>
        </div>
        <p className="mt-1 text-sm text-muted">{project.name} · {room.type}</p>
      </Link>
      <SaveButton id={room.id} name={room.name} className="absolute top-3 right-3" />
    </article>
  )
}
