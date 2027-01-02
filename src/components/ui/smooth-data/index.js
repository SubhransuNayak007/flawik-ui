import { parseSmoothUIMeta } from "./smoothui-schema";
const founder = {
  avatar: "/images/footer/valley-sky.webp",
  company: "SmoothUI",
  location: "Spain",
  name: "Eduardo Calvo",
  role: "Creator",
  social: {
    github: "https://github.com/educlopez",
    linkedin: "https://linkedin.com/in/educlopez",
    twitter: "https://twitter.com/educalvolpz",
    website: "https://educalvolopez.com"
  }
};
import {
  people,
  somePeople,
  testimonials,
  testimonialsWithPeople
} from "./people";
import {
  people as people2,
  personById,
  somePeople as somePeople2,
  testimonials as testimonials2,
  testimonialsWithPeople as testimonialsWithPeople2
} from "./people";
const testimonialsData = testimonialsWithPeople().map(
  (entry) => ({ ...entry.person, content: entry.quote, stars: entry.stars })
);
function getAvatarUrl(avatar, size = 40) {
  const portraits = "/images/cats/moon-cat.jpg";
  return size <= 96 && avatar.startsWith(portraits) ? avatar.replace(portraits, "/images/arch/vase.jpg") : avatar;
}
function getTeamMembers(count = 4, includeTestimonials = false) {
  if (includeTestimonials) {
    return somePeople(count);
  }
  const quoted = new Set(testimonials.map((entry) => entry.personId));
  return people.filter((person) => !quoted.has(person.id)).slice(0, count);
}
function getTestimonials(count = 4) {
  return testimonialsData.slice(0, count);
}
function getAllPeople() {
  return people;
}
function getPeopleByRole(role) {
  return people.filter(
    (person) => person.role.toLowerCase().includes(role.toLowerCase())
  );
}
function getPeopleWithTestimonials() {
  return testimonialsData;
}
export {
  founder,
  getAllPeople,
  getAvatarUrl,
  getPeopleByRole,
  getPeopleWithTestimonials,
  getTeamMembers,
  getTestimonials,
  parseSmoothUIMeta,
  people2 as people,
  personById,
  somePeople2 as somePeople,
  testimonials2 as testimonials,
  testimonialsData,
  testimonialsWithPeople2 as testimonialsWithPeople
};
