import { LocoFeaturedIndex } from "./component";

export default function Preview() {
  return (
    <LocoFeaturedIndex
      id="preview-featured-index"
      heading="Featured work"
      showHeading={true}
      items={[
        {
          id: "solaris",
          fullTitle: "Solaris",
          leftWord: "Solaris",
          rightWord: "",
          href: "#work-solaris",
          thumbnail: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=480&q=80",
        },
        {
          id: "northstar-collective",
          fullTitle: "Northstar Collective",
          leftWord: "Northstar",
          rightWord: "Collective",
          href: "#work-northstar",
          thumbnail: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=480&q=80",
        },
        {
          id: "the-harbor-house",
          fullTitle: "The Harbor House",
          leftWord: "The",
          rightWord: "Harbor House",
          href: "#work-harbor",
          thumbnail: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=480&q=80",
        },
        {
          id: "verve",
          fullTitle: "Verve",
          leftWord: "Verve",
          rightWord: "",
          href: "#work-verve",
          thumbnail: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=480&q=80",
        },
        {
          id: "apex-motors",
          fullTitle: "Apex Motors",
          leftWord: "Apex",
          rightWord: "Motors",
          href: "#work-apex",
          thumbnail: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=480&q=80",
        },
      ]}
      showAllCta={true}
      allCtaLabel="All Work"
      allCtaHref="#all-work"
      allCtaAriaLabel="See all projects"
      defaultItemAriaLabel="Read more about this project"
      borderBottom={true}
    />
  );
}
