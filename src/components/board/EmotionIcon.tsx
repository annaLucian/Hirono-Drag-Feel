import type { EmotionIconProps } from '@/types/emotionIconProps';
import type { EmotionIconType } from '@/types/emotionType';
import iconFang from '@/assets/icons/wolf.png';
import iconDroplet from '@/assets/icons/rabbit.png';
import iconHood from '@/assets/icons/bear.png';
import iconPumkin from '@/assets/icons/pumkin.png';
import iconGosth from '@/assets/icons/gotsh.png';
import iconBearLinear from '@/assets/icons/bear-linear.png';
import iconBat from '@/assets/icons/bat.png';
import iconBearBrown from '@/assets/icons/bear-brown.png';
import iconRabbitPink from '@/assets/icons/rabbit-pink.png';
import iconOwl from '@/assets/icons/olw.png';
import iconDefault from '@/assets/icons/default.png';

const iconMap: Record<EmotionIconType, string> = {
    fang: iconFang,
    droplet: iconDroplet,
    hood: iconHood,
    pumkin: iconPumkin,
    gosth: iconGosth,
    bearLinear: iconBearLinear,
    bat: iconBat,
    bearBrown: iconBearBrown,
    rabbitPink: iconRabbitPink,
    owl: iconOwl,
};

const EmotionIcon = ({
    type,
    alt = '',
    className = 'w-28 object-contain mx-auto select-none pointer-events-none',
}: EmotionIconProps) => {
    const iconSrc = iconMap[type] ?? iconDefault;

    return <img src={iconSrc} alt={alt} className={className} />;
};

export default EmotionIcon;
