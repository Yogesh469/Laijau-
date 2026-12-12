
import { motion } from "framer-motion";
import {
  Bike,ShoppingBasket,Package,MapPin,
Sparkles,Leaf} from "lucide-react";

const floatingItems = [
  {
    Icon: ShoppingBasket,
    position: "left-8 top-12",
    delay: 0,
  },
  {
    Icon: Package,
    position: "right-8 top-24",
    delay: 0.5,
  },
  {
    Icon: Leaf,
    position: "left-12 bottom-20",
    delay: 1,
  },
  {
    Icon: MapPin,
    position: "right-12 bottom-16",
    delay: 1.5,
  },
];

const AuthAnimation = () => {
  return (
    <div className="relative flex h-full min-h-[600px] w-full items-center justify-center overflow-hidden rounded-3xl bg-brand p-8 text-white">

      {/* Decorative background circles */}
      <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-light/20" />
      <div className="absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-accent/10" />

      {/* Floating icons */}
      {floatingItems.map(({ Icon, position, delay }, index) => (
        <motion.div
          key={index}
          className={`absolute ${position} flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-accent backdrop-blur-md`}
          animate={{ y: [0, -12, 0] }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay,
            ease: "easeInOut",
          }}
        >
          <Icon size={26} />
        </motion.div>
      ))}

      <div className="relative z-10 mx-auto flex max-w-lg flex-col items-center text-center">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-8"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm">
            <Sparkles size={16} className="text-accent" />
            <span>Shopping made simpler</span>
          </div>

          <h2 className="text-4xl font-bold leading-tight sm:text-5xl">
            Everything.
            <br />
            <span className="text-accent">Delivered.</span>
          </h2>

          <p className="mt-4 text-sm leading-7 text-white/75 sm:text-base">
            Discover your favourite local stores and get
            everything you need delivered to your doorstep.
          </p>
        </motion.div>

        {/* Delivery illustration */}
        <motion.div
          className="relative my-8 flex h-64 w-64 items-center justify-center sm:h-72 sm:w-72"
          animate={{ y: [0, -8, 0] }}
          transition={{
            duration: 3.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <div className="absolute inset-4 rounded-full border border-dashed border-white/30" />

          <div className="absolute inset-10 rounded-full bg-brand-light/20" />

          <motion.div
            className="relative z-10 flex h-40 w-40 items-center justify-center rounded-[2.5rem] bg-white shadow-2xl sm:h-48 sm:w-48"
            animate={{ rotate: [0, 2, 0, -2, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
          >
            <Bike size={105} strokeWidth={1.5} className="text-brand" />
          </motion.div>

          <motion.div
            className="absolute -right-1 top-8 rounded-xl bg-accent p-3 text-brand shadow-lg"
            animate={{ rotate: [0, 10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Package size={28} />
          </motion.div>

          <div className="absolute -bottom-1 left-2 rounded-xl bg-white p-3 text-brand shadow-lg">
            <ShoppingBasket size={25} />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-5"
        >
          <p className="text-sm font-medium text-white/90">
            Your city. Your stores. Your doorstep.
          </p>

          <div className="mt-4 flex items-center justify-center gap-2">
            <span className="h-1.5 w-8 rounded-full bg-accent" />
            <span className="h-1.5 w-2 rounded-full bg-white/40" />
            <span className="h-1.5 w-2 rounded-full bg-white/40" />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AuthAnimation;
