interface Config {
    // Content from Portfolio.v3
    FEED_URL: string;

    // Portfolio.v2
    V2_LOGO: string;
    V2_ICON: string;
    ROW_ICONS: Record<string, string>;
    DEFAULT_ROW_ICON: string;

    // Portfolio.v3
    V3_BASE_URL: string;

    // Backblaze
    BACKBLAZE_BASE_URL: string;

    // Open Graph
    OG_IMAGE: string;
    OG_DESC: string;
    OG_TITLE: string;
    OG_URL: string;
    OG_AUTHOR: string;
    OG_TYPE: string;
}

const config: Config = {
    // Content from Portfolio.v3
    FEED_URL:
        import.meta.env.PORTFOLIO_FEED_URL ||
        "https://kalenwallin.com/api/portfolio",

    // Portfolio.v2
    V2_LOGO: "https://i.kalenwallin.com/file/portfoliov2/media/kw.svg",
    V2_ICON: "https://i.kalenwallin.com/file/portfoliov2/media/favicon",
    // By Portfolio.v3 category id
    ROW_ICONS: {
        projects:
            "https://i.kalenwallin.com/file/portfoliov2/media/monitor-dashboard.png",
        events: "/img/calendar.svg",
        work: "https://i.kalenwallin.com/file/portfoliov2/media/briefcase-outline.png",
        blog: "https://i.kalenwallin.com/file/portfoliov2/media/post.png",
    },
    DEFAULT_ROW_ICON:
        "https://i.kalenwallin.com/file/portfoliov2/media/file-document.png",

    // Portfolio.v3
    V3_BASE_URL: "https://kalenwallin.com/",

    // Backblaze
    BACKBLAZE_BASE_URL: "https://i.kalenwallin.com/file/portfoliov2",

    // Open Graph
    OG_IMAGE:
        "https://i.kalenwallin.com/file/portfoliov2/media/portfoliov2.png",
    OG_DESC: "A showcase of my skills through experiences.",
    OG_TITLE: "Portfolio | Kalen Wallin",
    OG_URL: "https://v5.kalenwallin.com",
    OG_AUTHOR: "Kalen Wallin",
    OG_TYPE: "website",
};

export default config;
