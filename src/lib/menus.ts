import type { Recipe } from './recipes/types';
import { ChocolateEdgedChocolateChipCookies } from './recipes/ChocolateEdgedChocolateChipCookies';
import { ChocolateChipCookies } from './recipes/ChocolateChipCookies';
import { DoubleChocolateChewies } from './recipes/DoubleChocolateChewies';
import { LemonIcedCookies } from './recipes/LemonIcedCookies';
import { MaltedMilkChocolateCookies } from './recipes/MaltedMilkChocolateCookies';
import { PeanutButterCookies } from './recipes/PeanutButterCookies';
import { MintMeringueWreaths } from './recipes/MintMeringueWreaths';
import { CinnamonSugarPalmiers } from './recipes/CinnamonSugarPalmiers';
import { CrinkleCookies } from './recipes/CrinkleCookies';
import { PistachioCranberryBiscotti } from './recipes/PistachioCranberryBiscotti';
import { Kolacky } from './recipes/Kolacky';
import { SwedishThumbprintCookies } from './recipes/SwedishThumbprintCookies';
import { Kringles } from './recipes/Kringles';
import { SpritzCookies } from './recipes/SpritzCookies';
import { CreamWafers } from './recipes/CreamWafers';
import { ChewyMolassesSpiceCookies } from './recipes/ChewyMolassesSpiceCookies';
import { ShortbreadCookies } from './recipes/ShortbreadCookies';
import { SugarCookies } from './recipes/SugarCookies';
import { SnickerdoodleCookies } from './recipes/SnickerdoodleCookies';
import { MeringueStars } from './recipes/MeringueStars';
import { CandyCaneCookies } from './recipes/CandyCaneCookies';
import { RudolphCookies } from './recipes/RudolphCookies';
import { MonsterCookies } from './recipes/MonsterCookies';
import { PeanutButterBlossomCookies } from './recipes/PeanutButterBlossomCookies';
import { PeppermintChipCookies } from './recipes/PeppermintChipCookies';
import { ToBeDecided } from './recipes/ToBeDecided';

export type Menu = {
	[key in
		| '1'
		| '2'
		| '3'
		| '4'
		| '5'
		| '6'
		| '7'
		| '8'
		| '9'
		| '10'
		| '11'
		| '12'
		| '13'
		| '14'
		| '15'
		| '16'
		| '17'
		| '18'
		| '19'
		| '20'
		| '21'
		| '22'
		| '23'
		| '24']: Recipe;
} & {
	[key: string]: Recipe;
};

const Menu2025: Menu = {
	'1': ChocolateChipCookies,
	'2': DoubleChocolateChewies,
	'3': LemonIcedCookies,
	'4': MaltedMilkChocolateCookies,
	'5': PeanutButterCookies,
	'6': ChocolateEdgedChocolateChipCookies,
	'7': MintMeringueWreaths,
	'8': SnickerdoodleCookies,
	'9': CrinkleCookies,
	'10': MeringueStars,
	'11': SwedishThumbprintCookies,
	'12': Kolacky,
	'13': Kringles,
	'14': SpritzCookies,
	'15': CreamWafers,
	'16': ChewyMolassesSpiceCookies,
	'17': ShortbreadCookies,
	'18': SugarCookies,
	'19': PeanutButterBlossomCookies,
	'20': CinnamonSugarPalmiers,
	'21': PistachioCranberryBiscotti,
	'22': MonsterCookies,
	'23': CandyCaneCookies,
	'24': RudolphCookies
};

const Menu2026: Menu = {
	'1': PeppermintChipCookies,
	'2': PeanutButterCookies,
	'3': MaltedMilkChocolateCookies,
	'4': DoubleChocolateChewies,
	'5': CandyCaneCookies,
	'6': MintMeringueWreaths,
	'7': ToBeDecided,
	'8': ToBeDecided,
	'9': ToBeDecided,
	'10': ToBeDecided,
	'11': ToBeDecided,
	'12': ToBeDecided,
	'13': ToBeDecided,
	'14': ToBeDecided,
	'15': ToBeDecided,
	'16': ToBeDecided,
	'17': ToBeDecided,
	'18': ToBeDecided,
	'19': ToBeDecided,
	'20': ToBeDecided,
	'21': ToBeDecided,
	'22': ToBeDecided,
	'23': ToBeDecided,
	'24': ToBeDecided
};

export const AllMenus: Record<number, Menu> = {
	2025: Menu2025,
	2026: Menu2026
};

export const MenuYears = Object.keys(AllMenus)
	.map(Number)
	.sort((a, b) => b - a);

export const CurrentMenuYear = MenuYears[0];
