import Post from "../../src/models/post.model.js";
import Expert from "../../src/models/expert.model.js";
import BusinessPartner from "../../src/models/business-partner.model.js";
import User from "../../src/models/user.model.js";

const image = (key, alt) => ({ img: `/images/demo/${key}-medium.webp`, imgDesc: alt });

/**
 * One blog post, one team member and one business partner, so that /blog, /nas-tim and
 * /saradnici are not empty pages in a tour of the site. Safe to call more than once.
 * Needs an existing user (the post's author) - call it after seedEmployee().
 */
export async function seedDemoShowcase() {
  const author = await User.findOne();
  if (author && !(await Post.exists({ slug: "demo-velicina-helanki" }))) {
    await Post.create({
      title: "Kako da izaberete veličinu helanki",
      slug: "demo-velicina-helanki",
      excerpt: "Merenje struka i kukova u tri koraka, pa tabela veličina.",
      coverImage: image("blog-vodic-velicina", "Helanke i krojački metar"),
      author: author._id,
      status: "published",
      publishedAt: new Date(),
    });
  }
  if (!(await Expert.exists({ slug: "demo-jelena-petrovic" }))) {
    await Expert.create({
      firstName: "Jelena",
      lastName: "Petrović",
      slug: "demo-jelena-petrovic",
      title: "Modni savetnik",
      shortBio: "Savet o veličinama i kombinovanju garderobe.",
      image: image("ekspert", "Jelena Petrović"),
    });
  }
  if (!(await BusinessPartner.exists({ slug: "demo-fitness-studio-aktiv" }))) {
    await BusinessPartner.create({
      name: "Fitness studio Aktiv",
      slug: "demo-fitness-studio-aktiv",
      shortDescription: "Fitness studio sa kojim razmenjujemo preporuke.",
      coverImage: image("saradnik", "Fitness studio Aktiv"),
      outboundUrl: "https://partner.example/",
    });
  }
}
