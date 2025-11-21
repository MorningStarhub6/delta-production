import { useAuth } from "@/_core/hooks/useAuth";
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Gamepad2, Heart, Mail } from 'lucide-react';
import { getLoginUrl } from "@/const";

export default function Home() {
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main id="main-content" className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16 md:py-24">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Revolutionary Audio Games for Blind Gamers
            </h2>
            <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-2xl">
              At Delta Production, we are dedicated to creating immersive audio gaming experiences specifically designed for blind and visually impaired gamers. Our mission is to provide entertainment that goes beyond traditional accessibility—we create games that are built from the ground up with audio-first design.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-white text-blue-900 hover:bg-blue-50"
                onClick={() => document.getElementById('games')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Explore Our Games
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-blue-800"
                onClick={() => document.getElementById('downloads')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Downloads
              </Button>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-16 md:py-24 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-gray-900">
              About Delta Production
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold mb-4 text-gray-800">Our Mission</h3>
                <p className="text-gray-700 mb-4">
                  We believe that gaming should be accessible to everyone, regardless of visual ability. Our audio games offer rich soundscapes, engaging narratives, and intuitive controls that deliver experiences blind gamers have never had before.
                </p>
                <p className="text-gray-700">
                  Every game we create is tested extensively with screen readers including NVDA, JAWS, VoiceOver, TalkBack, and Narrator to ensure compatibility across all platforms—desktop and mobile.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4 text-gray-800">Accessibility First</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-3">
                    <span className="text-blue-600 font-bold mt-1">✓</span>
                    <span>Fully compatible with all major screen readers</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-600 font-bold mt-1">✓</span>
                    <span>Audio-first design from the ground up</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-600 font-bold mt-1">✓</span>
                    <span>Keyboard navigation support</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-600 font-bold mt-1">✓</span>
                    <span>Rich soundscapes and engaging narratives</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-600 font-bold mt-1">✓</span>
                    <span>Desktop and mobile support</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Games Section */}
        <section id="games" className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-gray-900">
              Our Audio Games
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {/* Fantasy Cricket */}
              <Card className="border-2 hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Gamepad2 className="w-6 h-6 text-blue-600" aria-hidden="true" />
                    <CardTitle>Fantasy Cricket</CardTitle>
                  </div>
                  <CardDescription>An immersive audio cricket game with 3D soundscapes</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 mb-4">
                    Experience the thrill of cricket through immersive audio gameplay. Play matches, manage your team, and compete in tournaments using only your ears.
                  </p>
                  <div className="inline-block bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-semibold">
                    Coming Soon
                  </div>
                </CardContent>
              </Card>

              {/* Wizard Masters */}
              <Card className="border-2 hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Gamepad2 className="w-6 h-6 text-purple-600" aria-hidden="true" />
                    <CardTitle>Wizard Masters</CardTitle>
                  </div>
                  <CardDescription>A magical audio adventure game</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 mb-4">
                    Enter a world of magic and mystery. Cast spells, solve magical puzzles, and battle dark forces in this enchanting audio adventure.
                  </p>
                  <div className="inline-block bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-semibold">
                    Coming Soon
                  </div>
                </CardContent>
              </Card>

              {/* Chess World */}
              <Card className="border-2 hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Gamepad2 className="w-6 h-6 text-gray-600" aria-hidden="true" />
                    <CardTitle>Chess World</CardTitle>
                  </div>
                  <CardDescription>A strategic audio chess game</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 mb-4">
                    Master the ancient game of chess through audio gameplay. Play against AI opponents or compete with other players in this classic strategy game.
                  </p>
                  <div className="inline-block bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-semibold">
                    Coming Soon
                  </div>
                </CardContent>
              </Card>
            </div>
            <div className="mt-8 p-4 bg-blue-50 border-l-4 border-blue-600 rounded">
              <p className="text-gray-800">
                <strong>More games coming soon!</strong> Check back regularly for new releases and updates about our upcoming titles.
              </p>
            </div>
          </div>
        </section>

        {/* Downloads Section */}
        <section id="downloads" className="py-16 md:py-24 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-gray-900">
              Downloads
            </h2>
            <p className="text-gray-700 mb-8 max-w-2xl">
              Access game guides, documentation, and resources for our audio games. Sign in to upload and manage files.
            </p>
            {!isAuthenticated ? (
              <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
                <p className="text-gray-800 mb-4">
                  Please log in to access downloads and manage files.
                </p>
                <a href={getLoginUrl()}>
                  <Button className="bg-blue-600 hover:bg-blue-700">
                    Sign In
                  </Button>
                </a>
              </div>
            ) : (
              <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                <p className="text-gray-800 mb-4">
                  Welcome! You can now access downloads and manage files.
                </p>
                {user?.role === 'admin' && (
                  <a href="/admin">
                    <Button className="bg-green-600 hover:bg-green-700">
                      Admin Dashboard
                    </Button>
                  </a>
                )}
              </div>
            )}
          </div>
        </section>

        {/* News Section */}
        <section id="news" className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-gray-900">
              Latest News & Updates
            </h2>
            <div className="space-y-6 max-w-3xl">
              {/* News Item 1 */}
              <article className="bg-white p-6 rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Welcome to Delta Production
                </h3>
                <time className="text-sm text-gray-500 block mb-3">November 17, 2025</time>
                <p className="text-gray-700">
                  We're excited to announce the launch of Delta Production! Our team is dedicated to creating the best audio gaming experiences for blind and visually impaired gamers. We are currently developing three amazing games: Fantasy Cricket, Wizard Masters, and Chess World. Stay tuned for our releases!
                </p>
              </article>

              {/* News Item 2 */}
              <article className="bg-white p-6 rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Games in Development
                </h3>
                <time className="text-sm text-gray-500 block mb-3">November 15, 2025</time>
                <p className="text-gray-700">
                  Our three flagship titles are currently in development. Fantasy Cricket, Wizard Masters, and Chess World are being carefully crafted to provide the best audio gaming experience for blind and visually impaired players. We're working hard to bring these games to you soon. Thank you for your patience and support!
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Donate Section */}
        <section id="donate" className="py-16 md:py-24 bg-gradient-to-r from-green-600 to-green-700 text-white">
          <div className="container mx-auto px-4 text-center">
            <div className="flex justify-center mb-4">
              <Heart className="w-12 h-12" aria-hidden="true" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Support Our Mission
            </h2>
            <p className="text-lg text-green-100 mb-8 max-w-2xl mx-auto">
              Delta Production is committed to making high-quality audio games accessible to everyone. Your donations help us continue developing innovative games and keep them affordable for the blind gaming community.
            </p>
            <p className="text-green-100 mb-8 max-w-2xl mx-auto">
              Every contribution, no matter the size, helps us create better gaming experiences and reach more players around the world.
            </p>
            <Button
              size="lg"
              className="bg-white text-green-700 hover:bg-green-50 font-bold"
              onClick={() => alert('Donation feature coming soon! Please contact us at nslakshan3@gmail.com')}
            >
              Donate Now
            </Button>
            <p className="text-green-100 mt-6 text-sm">
              Thank you for supporting accessible gaming! Your donations help us develop Fantasy Cricket, Wizard Masters, and Chess World.
            </p>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-16 md:py-24 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-gray-900">
              Get In Touch
            </h2>
            <div className="max-w-2xl">
              <p className="text-gray-700 mb-8">
                We love hearing from our community! Whether you have questions, feedback, or want to get involved with beta testing, we'd love to hear from you.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail className="w-6 h-6 text-blue-600 flex-shrink-0" aria-hidden="true" />
                  <div>
                    <strong className="block text-gray-900">Email:</strong>
                    <a
                      href="mailto:nslakshan3@gmail.com"
                      className="text-blue-600 hover:text-blue-800 transition-colors"
                    >
                      nslakshan3@gmail.com
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl text-blue-600 flex-shrink-0" aria-hidden="true">📱</span>
                  <div>
                    <strong className="block text-gray-900">WhatsApp:</strong>
                    <a
                      href="https://https://wa.me/94743799814"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800 transition-colors"
                    >
                      +94 743799814
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl text-blue-600 flex-shrink-0" aria-hidden="true">✈️</span>
                  <div>
                    <strong className="block text-gray-900">Telegram:</strong>
                    <a
                      href="https://t.me/tharu14_20"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800 transition-colors"
                    >
                      @tharu14_20
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
