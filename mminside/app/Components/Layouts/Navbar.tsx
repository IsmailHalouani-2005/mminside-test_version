import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHouse, faPlay } from '@fortawesome/free-solid-svg-icons';
import Link from 'next/link';

export const SimpleNav = () => (
    <div className="flex items-center justify-center h-fit gap-24">
        <Link href="/maison"><FontAwesomeIcon icon={faHouse} className="text-xl" /></Link>
        <Link href="/play"><FontAwesomeIcon icon={faPlay} className="text-xl" /></Link>
    </div>
);