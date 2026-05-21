import { Globe2, Heart, Leaf, Waves } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20">
      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-earth-100 text-earth-700 text-xs font-medium">
        <Globe2 className="w-3.5 h-3.5" /> About roundEarth
      </span>
      <h1 className="mt-4 text-4xl md:text-5xl font-extrabold text-slate-900">
        One small planet, lots of stories.
      </h1>
      <p className="mt-5 text-lg text-slate-600 leading-relaxed">
        roundEarth started as a notebook and grew into a blog. We write about the science of our
        world, the oceans that hold most of it, the climate we share, and the small everyday
        choices that quietly add up.
      </p>

      <div className="mt-10 grid sm:grid-cols-3 gap-4">
        <Pillar icon={<Waves className="w-5 h-5" />} title="Curious" body="We follow questions wherever they lead." />
        <Pillar icon={<Leaf className="w-5 h-5" />} title="Hopeful" body="There's still so much worth protecting." />
        <Pillar icon={<Heart className="w-5 h-5" />} title="Kind" body="To readers, writers, and the planet itself." />
      </div>

      <div className="prose-content mt-12 text-slate-800">
        <h2>How this site works</h2>
        <p>
          Every post you read — and every post you write — is stored right here in your browser.
          There's no account, no tracker, no database. Refresh the page and your stories are
          still here. Clear your browser data and you start fresh.
        </p>
        <h2>Why "roundEarth"?</h2>
        <p>
          Because it is. Because gravity is patient. Because a sphere is the most efficient way
          to be a planet — and a pretty good reminder that nothing in nature is wasted.
        </p>
      </div>
    </div>
  );
}

function Pillar({ icon, title, body }: { icon: any; title: string; body: string }) {
  return (
    <div className="p-5 rounded-xl bg-white border border-slate-200">
      <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-earth-100 text-earth-700">
        {icon}
      </span>
      <h3 className="mt-3 font-semibold text-slate-900">{title}</h3>
      <p className="mt-1 text-sm text-slate-600">{body}</p>
    </div>
  );
}
