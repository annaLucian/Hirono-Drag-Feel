import type { EmotionIconProps } from '@/types/emotionIconProps';
import type { EmotionIconType } from '@/types/emotionType';
import iconFang from '@/assets/icons-board/wolf.png';
import iconDroplet from '@/assets/icons-board/rabbit.png';
import iconHood from '@/assets/icons-board/bear.png';
import iconPumkin from '@/assets/icons-board/pumkin.png';
import iconGosth from '@/assets/icons-board/gotsh.png';
import iconBearLinear from '@/assets/icons-board/bear-linear.png';
import iconBat from '@/assets/icons-board/bat.png';
import iconBearBrown from '@/assets/icons-board/bear-brown.png';
import iconRabbitPink from '@/assets/icons-board/rabbit-pink.png';
import iconOwl from '@/assets/icons-board/olw.png';
import iconDefault from '@/assets/icons-board/default.png';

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
    className = 'w-20 object-contain mx-auto select-none pointer-events-none 2xl:w-26',
}: EmotionIconProps) => {
    const iconSrc = iconMap[type] ?? iconDefault;

    return <img src={iconSrc} alt={alt} className={className} />;
};

export default EmotionIcon;
