import { motion } from "framer-motion";
import { Heart, Sparkles, Quote } from "lucide-react";
import aboutImg from "@/assets/products/sesame-oil.png";

const OurStory = () => {
    return (
        <section className="relative py-12 lg:py-20 overflow-hidden bg-[#FAF9F6]">
            {/* Background Decorative Element */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-accent/5 -skew-x-12 translate-x-1/2 pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">

                    {/* Left: Interactive Image Composition */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        {/* Main Image with decorative border */}
                        <div className="relative rounded-[2rem] overflow-hidden border-[12px] border-white shadow-2xl aspect-square">
                            <img
                                src={aboutImg}
                                alt="Handcrafting snacks"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                        </div>

                        {/* Floating Stat Card 1 */}
                        <motion.div
                            animate={{ y: [0, -15, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -top-6 -right-6 md:right-0 bg-white p-5 rounded-2xl shadow-xl flex items-center gap-4 border border-accent/10"
                        >
                            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                                <Heart className="w-6 h-6 fill-current" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-gray-900 leading-none">100%</p>
                                <p className="text-xs text-gray-500 uppercase font-bold tracking-tighter">Authentic Care</p>
                            </div>
                        </motion.div>

                        {/* Floating Stat Card 2 */}
                        <motion.div
                            animate={{ y: [0, 15, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -bottom-8 -left-6 md:left-10 z-20 bg-primary p-6 rounded-2xl shadow-xl text-white max-w-[200px]"
                        >
                            <Quote className="w-5 h-5 text-accent mb-2" />
                            <p className="text-sm font-medium leading-relaxed italic">
                                "We don't just make oil; we bring back health to your kitchen."
                            </p>
                        </motion.div>
                    </motion.div>

                    {/* Right: Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-bold tracking-widest uppercase mb-6">
                            <Sparkles className="w-3 h-3" />
                            Our Philosophy
                        </div>

                        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-8">
                            Born From a Love <br />
                            <span className="text-accent italic">Of Purity.</span>
                        </h1>

                        <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                            <p>
                                <strong className="text-gray-900 font-bold">Lakdi Ghana Oil</strong> started with a simple realization: modern refined oils are stripped of all their natural goodness. We wanted to bring back the authentic taste and health benefits of traditional oils.
                            </p>
                            <p>
                                We traveled across the country to find the best farmers and authentic wooden ghanis to ensure that every drop of oil we produce is as pure as nature intended.
                            </p>
                        </div>
                        <div className="mt-10 pt-10 border-t border-gray-200">
                            <p className="text-gray-600 text-lg leading-relaxed">We adhere strictly to the cold-press method, ensuring the oil temperature never exceeds a certain limit, preserving the vital nutrients, antioxidants, and the distinct aroma of the seeds.</p>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default OurStory;