import storyImage from "@/assets/hero-banner.jpg";

const StorylineSection = () => {
  return (
    <section className="relative section-padding overflow-hidden bg-background">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-accent/15 to-sage/15 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-sage/15 to-accent/15 rounded-full blur-3xl -z-10" />

      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="grid items-center gap-16 md:grid-cols-2 lg:gap-20">
          {/* ================= IMAGE ================= */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-sage via-accent to-primary rounded-3xl blur-lg opacity-20 group-hover:opacity-40 transition duration-500" />
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <img
                src={storyImage}
                alt="Traditional homemade preparation"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />
            </div>
          </div>

          {/* ================= TEXT ================= */}
          <div className="text-center md:text-left space-y-8">
            <div className="space-y-4">
              <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold leading-tight">
                <span className="text-accent">Food the way</span>
                <br />
                <span className="text-primary">it was meant to be</span>
              </h2>
            </div>

            <div className="space-y-6 text-lg md:text-xl leading-relaxed">
              <p className="font-medium text-foreground">
                In a world full of{" "}
                <span className="text-primary font-semibold">
                  preservatives
                </span>
                , <span className="text-primary font-semibold">shortcuts</span>,
                and{" "}
                <span className="text-primary font-semibold">
                  artificial flavors
                </span>
                , we chose a different path.
              </p>

              <p className="text-foreground/80">
                Everything we create begins with{" "}
                <span className="font-semibold text-accent">
                  real ingredients
                </span>
                ,{" "}
                <span className="font-semibold text-accent">
                  mindful processes
                </span>
                , and{" "}
                <span className="font-semibold text-accent">
                  time-honored traditions.
                </span>
                .
              </p>

              <div className="pt-4">
                <p className="text-2xl md:text-3xl font-display font-semibold text-primary leading-snug">
                  Because good food doesn't just fill you <br></br>- it cares
                  for you.
                </p>
              </div>
            </div>

            {/* Decorative Line */}
            <div className="flex items-center gap-3 pt-4">
              <div className="h-1 w-16 bg-primary rounded-full" />
              <div className="h-1 w-8 bg-accent rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StorylineSection;
