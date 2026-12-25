export interface Post {
    slug: string;
    url: string;
    title: string;
    cover: string | null;
}

export interface Event {
    date: string;
    title: string;
    url: string | null;
    details: string;
}

export interface Category {
    id: string;
    name: string;
    posts: Post[];
    upcoming: Event[];
    past: Event[];
}

export interface Row extends Category {
    order: number;
    icon: string;
}

export interface About {
    intro: string;
    timeline: {
        year: string;
        entries: {
            when: string;
            text: { text: string; url: string | null }[];
        }[];
    }[];
}

export interface Feed {
    categories: Category[];
    about: About;
}

export interface Props {
    title: string;
}
