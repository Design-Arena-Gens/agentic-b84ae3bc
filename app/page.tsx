'use client';

import { useMemo, useState } from "react";
import styles from "./page.module.css";

const featuredGames = [
  {
    id: "royal-rumble",
    title: "Royal Rumble",
    entryFee: "$5,000",
    reward: "$100k Jackpot",
    icon: "👑"
  },
  {
    id: "dragon-baccarat",
    title: "Dragon Baccarat",
    entryFee: "$2,500",
    reward: "$35k Prize Pool",
    icon: "🐉"
  },
  {
    id: "emerald-blackjack",
    title: "Emerald Blackjack",
    entryFee: "$1,000",
    reward: "$12k Reward",
    icon: "♣️"
  },
  {
    id: "phoenix-poker",
    title: "Phoenix Poker",
    entryFee: "$500",
    reward: "$8k Reward",
    icon: "🔥"
  }
];

const categories = [
  {
    id: "classic",
    title: "Classic Games",
    icon: "♠️",
    description: "Crush timeless tables"
  },
  {
    id: "quick",
    title: "Quick Games",
    icon: "⏱",
    description: "5-minute high stakes"
  },
  {
    id: "friends",
    title: "Friends Games",
    icon: "👥",
    description: "Invite-only lounges"
  },
  {
    id: "training",
    title: "Training",
    icon: "♞",
    description: "Sharpen your strategy"
  }
];

const navItems = [
  { id: "home", label: "Home", icon: "🏠" },
  { id: "friends", label: "Friends", icon: "🤝" },
  { id: "tournaments", label: "Tournaments", icon: "🏆" },
  { id: "shop", label: "Shop", icon: "🛍️" }
];

const variants = [
  { id: "variant1", label: "Variant 1 — Instant-Play Carousel" },
  { id: "variant2", label: "Variant 2 — Category Hub" }
];

export default function Home() {
  const [currentVariant, setCurrentVariant] = useState<(typeof variants)[number]["id"]>("variant1");

  const carouselGames = useMemo(() => {
    const extended = [...featuredGames, ...featuredGames.slice(0, 2)];
    return extended;
  }, []);

  return (
    <main className={styles.wrapper}>
      <div className={styles.variantToggle}>
        {variants.map((variant) => (
          <button
            key={variant.id}
            className={currentVariant === variant.id ? styles.variantActive : styles.variantButton}
            onClick={() => setCurrentVariant(variant.id)}
            type="button"
          >
            {variant.label}
          </button>
        ))}
      </div>

      {currentVariant === "variant1" ? (
        <section className={styles.lobbyCard}>
          <header className={styles.topBar}>
            <div className={styles.player}>
              <div className={styles.avatarGlow}>
                <div className={styles.avatar}>KB</div>
              </div>
              <div>
                <p className={styles.playerName}>King Bolola</p>
                <p className={styles.vipTier}>VIP Sapphire</p>
              </div>
            </div>
            <div className={styles.balance}>
              <span className={styles.balanceLabel}>Balance</span>
              <span className={styles.balanceValue}>$1,250,000</span>
            </div>
            <button className={styles.dailyBonus} type="button">
              Daily Bonus
            </button>
          </header>

          <div className={styles.carouselContainer}>
            <div className={styles.carouselTrack}>
              {carouselGames.map((game, index) => (
                <article
                  key={`${game.id}-${index}`}
                  className={styles.gameCard}
                  style={{ animationDelay: `${index * 2}s` }}
                >
                  <div className={styles.gameGlow} />
                  <div className={styles.gameContent}>
                    <span className={styles.gameIcon}>{game.icon}</span>
                    <h3 className={styles.gameTitle}>{game.title}</h3>
                    <div className={styles.gameMeta}>
                      <div>
                        <span className={styles.metaLabel}>Entry Fee</span>
                        <span className={styles.metaValue}>{game.entryFee}</span>
                      </div>
                      <div>
                        <span className={styles.metaLabel}>Reward</span>
                        <span className={styles.metaValue}>{game.reward}</span>
                      </div>
                    </div>
                    <button className={styles.playNowButton} type="button">
                      Play Now
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <nav className={styles.bottomNav}>
            {navItems.map((item) => (
              <button key={item.id} className={styles.navItem} type="button">
                <span className={styles.navIcon}>{item.icon}</span>
                <span className={styles.navLabel}>{item.label}</span>
              </button>
            ))}
          </nav>
        </section>
      ) : (
        <section className={styles.variantTwoCard}>
          <header className={styles.topBarCompact}>
            <div>
              <p className={styles.playerName}>King Bolola</p>
              <p className={styles.vipTier}>Choose your arena</p>
            </div>
            <div className={styles.balanceChip}>$1.25M</div>
          </header>

          <div className={styles.categoryStack}>
            {categories.map((category) => (
              <button key={category.id} className={styles.categoryButton} type="button">
                <div className={styles.categoryIcon}>{category.icon}</div>
                <div className={styles.categoryDetails}>
                  <span className={styles.categoryTitle}>{category.title}</span>
                  <span className={styles.categoryDescription}>{category.description}</span>
                </div>
                <span className={styles.categoryChevron}>›</span>
              </button>
            ))}
          </div>

          <div className={styles.tournamentBanner}>
            <div className={styles.bannerGlow} />
            <div className={styles.bannerContent}>
              <h3>Top Tournaments Today</h3>
              <p>Golden Royale · Midnight Blitz · VIP Legends</p>
            </div>
            <button className={styles.bannerCta} type="button">
              View All
            </button>
          </div>

          <button className={styles.variantTwoPlayNow} type="button">
            Play Now
          </button>
        </section>
      )}
    </main>
  );
}
