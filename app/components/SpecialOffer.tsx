import Image from 'next/image';

interface Professor {
  name: string;
  experience: string;
  avatarUrl?: string;
}

interface SpecialOfferProps {
  discountPercent: number;
  professor: Professor;
  onReserveClick: () => void;
}

export default function SpecialOffer({ discountPercent, professor, onReserveClick }: SpecialOfferProps) {
  return (
    <div className="border border-[#2669d4] rounded-lg p-6 bg-wasabi-50 w-full h-full flex flex-col justify-between">
      <div className="flex items-center justify-center mb-4">
        <span className="w-full bg-[#2669d4] text-white text-sm font-medium px-8 py-2 rounded-full text-center flex items-center justify-center gap-2">
          <Image src="/icon-offre.png" alt="" width={20} height={20} />
          OFFRE SPÉCIALE
        </span>
      </div>
      <p className="text-sm mb-4 flex-grow text-[#091831c4]  text-center">
        {discountPercent}% de réduction à l’inscription !
      </p>
      <div className="flex items-center gap-3 mb-4 bg-[#ffffffb7] rounded-xl p-1 shadow">
        <img
          src={professor.avatarUrl || '/default-avatar.png'}
          alt={professor.name}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <p className="text-sm font-semibold text-[#091831c4] ">{professor.name}</p>
          <p className="text-xs text-[#091831c4] ">{professor.experience}</p>
        </div>
      </div>
<div className="flex justify-center mb-4">
  <button
    onClick={onReserveClick}
    className="w-full bg-[#2669d4] text-[#E2D281] border-2 border-[#E2D281] hover:bg-[#ffffffeb] hover:text-[#E2D281] font-medium py-2 rounded-full transition-colors flex items-center justify-center gap-2"
  >
    <Image src="/icons-commencer.png" alt="" width={20} height={20} className="shrink-0" />
    <span>Réservez</span>
  </button>
</div>
      <ul className="text-xs text-[#091831c4] space-y-1 ">
        <li>✅ Essai gratuit 40 minutes</li>
        <li>✅ Satisfaction garantie</li>
      </ul>
    </div>
  );
}
