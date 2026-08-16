import { useParams } from 'react-router-dom';
import { TECH_ITEMS_DATA } from '../data';

export default function TechnologyDetails() {
  const { id } = useParams<{ id: string }>();

  const technology = TECH_ITEMS_DATA.find(
    (tech) => tech.id === id
  );

  if (!technology) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <h1 className="text-white font-mono text-xl">
          TECHNOLOGY_NOT_FOUND
        </h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <h1 className="text-white font-display font-bold text-5xl">
        {technology.name}
      </h1>
    </div>
  );
}