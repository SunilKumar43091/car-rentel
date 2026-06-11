export default function BlogSection() {
  const blogs = [
    {
      title: "How To Choose The Right Car",
      date: "12 April 2024",
      img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70",
    },
    {
      title: "Which plan is right for me?",
      date: "12 April 2024",
      img: "https://images.unsplash.com/photo-1493238792000-8113da705763",
    },
    {
      title: "Enjoy Speed, Choice & Total Control",
      date: "12 April 2024",
      img: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c",
    },
  ];

  return (
    <section className="px-4 md:px-10 py-10 max-w-7xl mx-auto">
      <h2 className="text-2xl md:text-4xl font-bold text-center mb-8">
        Latest blog posts & news
      </h2>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {blogs.map((blog, index) => (
          <div
            key={index}
            className="bg-white rounded-xl overflow-hidden shadow-sm flex flex-col"
          >
            {/* Image */}
            <div className="w-full h-48 overflow-hidden">
              <img
                src={blog.img}
                alt={blog.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Content */}
            <div className="p-4 flex flex-col flex-grow">
              <h3 className="font-semibold text-sm md:text-base mb-2">
                {blog.title}
              </h3>
              <p className="text-xs text-gray-500 mt-auto">
                News / {blog.date}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}