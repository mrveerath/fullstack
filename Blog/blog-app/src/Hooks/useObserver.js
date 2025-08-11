export const createObserver = (target, callback) => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) callback();
        });
      },
      { root: null, rootMargin: '0px', threshold: 0.1 }
    );
    observer.observe(target);
    return observer;
  };