import { getBlogs } from "@/lib/api";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import ArticleGrid from "./components/ArticleGrid";

export default async function HomePage() {
  const data = await getBlogs();

  return (
    <>
      <Header />
      <main>
        <Hero />
        <ArticleGrid blogs={data.blogs} />
      </main>
      <Footer />
    </>
  );
}
