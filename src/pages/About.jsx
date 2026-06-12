import IrisWipe from '../components/IrisWipe';
import { Link } from 'react-router-dom';
import { images } from '../lib/images';

export default function About() {
  return (
    <div className="pt-28 sm:pt-36 pb-20">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 flex flex-col gap-16 sm:gap-24">
        <IrisWipe>
          <header>
            <h1 className="font-display text-4xl sm:text-5xl text-ink mb-3">Historia</h1>
            <p className="whisper text-lg sm:text-xl">Najmniejsza pizzeria na największej alei.</p>
          </header>
        </IrisWipe>

        {/* Origin */}
        <IrisWipe>
          <figure className="edit-frame mb-6">
            <img
              src={images.about.hero}
              alt="Pizza margherita z brzegiem leoparda, prosto z pieca opalanego drewnem"
              loading="lazy"
              width="2000"
              height="1333"
              className="w-full h-auto object-cover aspect-[3/2]"
            />
          </figure>
          <h2 className="font-display text-2xl sm:text-3xl text-ink mb-3">Początek</h2>
          <p className="text-ink/80 leading-relaxed mb-4">
            W lutym 2025 roku, w miejscu dawnej kwiaciarni przy Alejach Racławickich 22, otworzyły się
            drzwi czegoś nowego. Lokal jest mały — naprawdę mały. Jeden piec, jeden blat, miejsce na
            tyle, by zmieścić ciasto, ogień i parę rąk. To wszystko.
          </p>
          <p className="text-ink/80 leading-relaxed mb-4">
            Pierwszego dnia otworzyliśmy okno, rozpaliliśmy piec i czekaliśmy. Nie wiedzieliśmy,
            czy ktoś zauważy kolejny lokal na alei, którą codziennie przemierzają tysiące ludzi
            w drodze na uczelnię. Zauważyli — najpierw zapach, potem światło z pieca, a potem
            kolejka.
          </p>
          <p className="text-ink/80 leading-relaxed">
            Od tamtej pory niewiele się zmieniło w samym lokalu — wciąż jest ciasny, wciąż nie ma
            tu miejsc siedzących. Zmieniło się to, ile osób wie, że tu jesteśmy.
          </p>
        </IrisWipe>
      </div>

      {/* Philosophy — full-width split, breaks the single-column rhythm */}
      <div className="section-pad bg-paper mt-16 sm:mt-24">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 grid sm:grid-cols-2 gap-8 sm:gap-16 items-center">
          <IrisWipe>
            <span className="label text-terracotta block mb-3">Filozofia</span>
            <p className="whisper text-2xl sm:text-3xl max-w-sm">
              Ciasto czeka. Piec nie czeka.
            </p>
          </IrisWipe>
          <IrisWipe delay={100}>
            <div className="flex flex-col gap-4">
              <p className="text-ink/80 leading-relaxed">
                Ciasto neapolitańskie potrzebuje czasu — u nas odpoczywa 24 godziny, fermentując powoli,
                aż stanie się lekkie i pełne bąbelków. Piec robi resztę: krótki, gorący wypiek, który
                zostawia charakterystyczne, leoparde przypalenia na brzegu.
              </p>
              <p className="text-ink/80 leading-relaxed">
                Mały lokal nie jest ograniczeniem — jest punktem skupienia. Wszystko, co się liczy,
                mieści się w zasięgu wzroku: ciasto, ogień, ręce. Nic nie chowa się w zapleczu.
              </p>
              <p className="text-ink/80 leading-relaxed">
                Nie gonimy za liczbą miejsc na karcie. Wolimy zrobić sześć pizz naprawdę dobrze niż
                dwadzieścia przeciętnie. Składniki przyjeżdżają tam, gdzie się da, prosto z Włoch —
                mozzarella fior di latte, San Marzano, 'nduja kalabryjska.
              </p>
              <p className="text-ink/80 leading-relaxed">
                Brak sali nie oznacza braku gościnności. Kiedy czekasz na pizzę, stojąc przy oknie,
                widzisz cały proces — od łopaty po pierwszy kawałek. To nasza wersja obsługi przy
                stoliku.
              </p>
            </div>
          </IrisWipe>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-5 sm:px-8 flex flex-col gap-16 sm:gap-24 mt-16 sm:mt-24">
        {/* Pink Pizza story */}
        <IrisWipe>
          <figure className="edit-frame ring-1 ring-flush/40 mb-6">
            <img
              src={images.about.pinkPizza}
              alt="Różowa Pizza — danie, które stało się wirusowym hitem La Vista"
              loading="lazy"
              width="1600"
              height="2000"
              className="w-full h-auto object-cover aspect-[4/5]"
            />
          </figure>
          <h2 className="font-display text-2xl sm:text-3xl text-ink mb-3">Różowa Pizza</h2>
          <p className="text-ink/80 leading-relaxed mb-4">
            Różowy sos na bazie pomidora i buraka, świeża stracciatella, oliwa bazyliowa i odrobina
            mięty — początkowo to był eksperyment na zaplecze, coś, co testowaliśmy między
            zamówieniami w spokojniejsze popołudnia.
          </p>
          <p className="text-ink/80 leading-relaxed mb-4">
            Wystarczyło jedno nagranie. Ktoś sfotografował pizzę w świetle z okna, ktoś inny nagrał
            ją na TikToku — i w ciągu kilku tygodni telefon nie przestawał dzwonić. Ludzie pytali
            wprost: &bdquo;Macie tę różową?&rdquo;
          </p>
          <p className="text-ink/80 leading-relaxed">
            Dziś Różowa Pizza to nasze danie sygnaturowe — nie gimmick, a połączenie smaków, które
            naprawdę działa: ziemisty słodki burak, kwaskowata stracciatella, świeża mięta. To
            danie, dla którego ludzie nas znaleźli — i wracają.
          </p>
        </IrisWipe>

        {/* Invitation */}
        <IrisWipe>
          <div className="text-center">
            <p className="whisper text-xl sm:text-2xl mb-6">Odwiedź nas po wschodniej stronie alei.</p>
            <Link
              to="/kontakt"
              className="inline-flex items-center justify-center min-h-[48px] px-8 py-3 rounded-sm bg-terracotta text-cream font-sans font-medium tracking-wide transition-transform duration-300 ease-editorial hover:scale-[1.04]"
            >
              Odwiedź nas
            </Link>
          </div>
        </IrisWipe>
      </div>
    </div>
  );
}
