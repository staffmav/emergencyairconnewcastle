import { ShieldIcon, CheckCircleIcon, WrenchIcon, ClockIcon, PinIcon } from './icons';

const badges = [
  { label: 'F-Gas Certified', Icon: ShieldIcon },
  { label: 'REFCOM Registered', Icon: CheckCircleIcon },
  { label: 'City & Guilds Qualified', Icon: WrenchIcon },
  { label: '20+ Years’ Experience', Icon: ClockIcon },
  { label: 'Fully Insured', Icon: ShieldIcon },
  { label: 'Local North-East Engineers', Icon: PinIcon },
];

export default function TrustBadges() {
  return (
    <ul className="trustbadges">
      {badges.map(({ label, Icon }) => (
        <li key={label}>
          <Icon />
          {label}
        </li>
      ))}
    </ul>
  );
}
