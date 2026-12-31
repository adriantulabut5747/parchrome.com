// The picture of one weapon or armor piece. Files: public/aaa/ac/odyssey/gear/<id>.webp, most of them cut out.
import { withBase } from '~/shell/paths';

export const Ico = ({ id, alt = '' }: { id: string; alt?: string }) => <img className="ac-od-ico" src={withBase(`/aaa/ac/odyssey/gear/${id}.webp`)} alt={alt} width={360} height={360} loading="lazy" decoding="async" />;
