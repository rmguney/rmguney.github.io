import React from 'react';
import { LanguageUtils } from '../../utils/languageUtils';

const MAX_CARD_LANGUAGES = 3;

interface BadgesProps {
    languages: Record<string, number>;
    hasWebsite: boolean;
    isPortfolio: boolean;
}

const Badges: React.FC<BadgesProps> = ({ languages, hasWebsite, isPortfolio }) => {
    const websiteBadge = hasWebsite ? (
        <div className="w-full flex justify-center mb-0.5">
            <div
                key="website"
                className="text-[10px] px-0.5 py-0 inline-flex items-center justify-center text-white/90"
            >
                {isPortfolio ? (
                    <>
                        <span
                            className="inline-flex items-center justify-center mr-[2px] mb-0 lg:mb-0.5"
                            style={{ color: '#f59e0b', fontSize: '9px', lineHeight: 1 }}
                        >★</span>
                        <span className="text-white/50">You are here!</span>
                    </>
                ) : (
                    <>
                        <span
                            className="inline-flex items-center justify-center mr-[2px] mb-0 lg:mb-0.5"
                            style={{ color: '#10b981', fontSize: '9px', lineHeight: 1 }}
                        >★</span>
                        <span className="text-white/50">Deployment Live</span>
                    </>
                )}
            </div>
        </div>
    ) : null;

    let languageBadges = null;
    let moreBadge = null;
    if (languages && Object.keys(languages).length > 0) {
        const totalBytes = Object.values(languages).reduce((sum, bytes) => sum + bytes, 0);

        const allLanguages = Object.entries(languages)
            .filter(([, bytes]) => bytes > 0)
            .sort(([, bytesA], [, bytesB]) => bytesB - bytesA)
            .map(([lang, bytes]) => {
                const percentage = Math.round((bytes / totalBytes) * 100);
                return { lang, label: percentage > 0 ? `${percentage}%` : '<1%' };
            });

        const displayLanguages = allLanguages.slice(0, MAX_CARD_LANGUAGES);
        const remainingCount = allLanguages.length - displayLanguages.length;

        if (remainingCount > 0) {
            moreBadge = (
                <div className="w-full flex justify-center">
                    <div className="text-[10px] px-0.5 py-0 inline-flex items-center justify-center text-white/30">
                        <span className="text-white/30">+{remainingCount} more</span>
                    </div>
                </div>
            );
        }

        if (displayLanguages.length > 0) {
            languageBadges = (
                <div className="w-full flex flex-wrap justify-center gap-[1px] mb-0.5">
                    {displayLanguages.map(({ lang, label }) => {
                        const color = LanguageUtils.getColor(lang);
                        return (
                            <div
                                key={lang}
                                className="text-[10px] px-0.5 py-0 inline-flex items-center justify-center text-white/50 mr-0.5"
                            >
                                <span
                                    className="inline-block w-[5px] h-[5px] rounded-full mr-[2px]"
                                    style={{ backgroundColor: color }}
                                ></span>
                                <span>{lang}</span>
                                <span className="ml-[2px] text-white/30">{label}</span>
                            </div>
                        );
                    })}
                </div>
            );
        }
    }

    return (
        <div className="flex flex-col items-center w-full">
            {websiteBadge}
            {languageBadges}
            {moreBadge}
        </div>
    );
};

export default Badges;
