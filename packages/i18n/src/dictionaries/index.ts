import type { Locale } from '../locales';
import type { HomeDictionary } from '../types';
import ca from './ca';
import es from './es';
import en from './en';
import fr from './fr';
import de from './de';
import it from './it';
import pt from './pt';

export const dictionaries: Record<Locale, HomeDictionary> = { ca, es, en, fr, de, it, pt };
