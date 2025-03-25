import styles from "./page.module.scss";

export default function Privacy() {
  return (
    <main className={styles.page}>
      <div className={styles["modal-window"]}>
        <div className={styles["modal-window__content"]}>
          <h1 className={styles["modal-window__heading"]}>Privacybeleid</h1>
          <h2 className={styles["modal-window__subheading"]}>Wie zijn wij</h2>
          <p className={styles["modal-window__text"]}>
            Het adres van onze website is: https://bijlespunt.be. Het is een
            dienst van 3D Software Lab BV met als ondernemingsnummer
            BE0700.384.738 en maatschappelijke zetel gevestigd op Isenbaertlei
            38, 2930 Brasschaat.
          </p>
          <h2 className={styles["modal-window__subheading"]}>Reacties</h2>
          <p className={styles["modal-window__text"]}>
            Als bezoekers reacties achterlaten op de website, verzamelen we de
            gegevens die getoond wordt in het reactieformulier, het IP-adres van
            de bezoeker en de browser user agent om spam te bestrijden.
          </p>
          <p className={styles["modal-window__text"]}>
            Een geanonimiseerde string, gemaakt op basis van je e-mailadres (dit
            wordt ook een hash genoemd) kan worden gestuurd naar de Gravatar
            dienst indien je dit gebruikt. De privacybeleid pagina kun je hier
            vinden: https://automattic.com/privacy/. Nadat je reactie is
            goedgekeurd, is je profielfoto publiekelijk zichtbaar in de context
            van je reactie.
          </p>
          <h2 className={styles["modal-window__subheading"]}>Media</h2>
          <p className={styles["modal-window__text"]}>
            Als je afbeeldingen naar de website upload, moet je voorkomen dat je
            afbeeldingen uploadt met daarin GPS locatiegegevens (EXIF data).
            Bezoekers van de website kunnen de afbeeldingen van je website
            downloaden en deze locatiegegevens inzien.
          </p>
          <h2 className={styles["modal-window__subheading"]}>Cookies</h2>
          <p className={styles["modal-window__text"]}>
            Wanneer je een reactie achterlaat op onze website, kun je aangeven
            of we je naam, je e-mailadres en website in een cookie opgeslagen
            mogen worden. Dit doen we voor jouw gemak zodat je deze gegevens
            niet opnieuw hoeft in te vullen voor een nieuwe reactie. Deze
            cookies zijn een jaar lang geldig.
          </p>
          <p className={styles["modal-window__text"]}>
            Indien je een account hebt en je logt in op deze website, slaan we
            een tijdelijk cookie op om te bepalen of jouw browser cookies
            accepteert. Deze cookie bevat geen persoonsgegevens en wordt
            verwijderd zodra je je browser sluit.
          </p>
          <p className={styles["modal-window__text"]}>
            Zodra je inlogt, zullen we enkele cookies bewaren in verband met
            jouw login informatie en schermweergave opties. Login cookies zijn 2
            dagen geldig en cookies voor schermweergave opties 1 jaar. Als je
            “Herinner mij” selecteert, wordt je login 2 weken bewaard. Zodra je
            uitlogt van jouw account, worden de login cookies verwijderd.
          </p>
          <p className={styles["modal-window__text"]}>
            Wanneer je een bericht wijzigt of publiceert, wordt een aanvullende
            cookie door je browser opgeslagen. Deze cookie bevat geen
            persoonsgegevens en bevat alleen maar het bericht ID van het artikel
            wat je hebt bewerkt. Deze cookie is na een dag verlopen.
          </p>
          <h2 className={styles["modal-window__subheading"]}>
            Ingesloten inhoud van andere websites
          </h2>
          <p className={styles["modal-window__text"]}>
            Berichten op deze website kunnen ingesloten (embedded) inhoud
            bevatten. Bijvoorbeeld video’s, afbeeldingen, berichten, enz.
            Ingesloten inhoud van andere websites gedraagt zich exact hetzelfde
            alsof de bezoeker deze andere website heeft bezocht.
          </p>
          <p className={styles["modal-window__text"]}>
            Deze websites kunnen gegevens over jou verzamelen, cookies
            gebruiken, tracking van derde partijen insluiten en je interactie
            met deze ingesloten inhoud monitoren, inclusief de interactie met
            ingesloten inhoud als je een account hebt en ingelogd bent op die
            website.
          </p>
          <h2 className={styles["modal-window__subheading"]}>
            Met wie we je gegevens delen
          </h2>
          <p className={styles["modal-window__text"]}>
            Als je een wachtwoord reset aanvraagt, wordt je IP-adres opgenomen
            in de reset e-mail.
          </p>
          <h2 className={styles["modal-window__subheading"]}>
            Hoelang we je gegevens bewaren
          </h2>
          <p className={styles["modal-window__text"]}>
            Wanneer je een reactie achterlaat dan wordt die reactie en de
            metadata van die reactie voor altijd bewaard. Op deze manier kunnen
            we vervolgreacties automatisch herkennen en goedkeuren in plaats van
            dat we ze moeten modereren.
          </p>
          <p className={styles["modal-window__text"]}>
            Voor gebruikers die zich registreren op onze website (indien van
            toepassing), bewaren we ook persoonlijke informatie in hun
            gebruikersprofiel. Alle gebruikers kunnen hun persoonlijke
            informatie bekijken, wijzigen of verwijderen op ieder moment (enkel
            de gebruikersnaam kan niet gewijzigd worden). Beheerders van de
            website kunnen deze informatie ook bekijken en wijzigen.
          </p>
          <h2 className={styles["modal-window__subheading"]}>
            Welke rechten heb je van je eigen gegevens
          </h2>
          <p className={styles["modal-window__text"]}>
            Als je een account hebt op deze website of je hebt reacties
            geplaatst, kan je verzoeken om een exportbestand van je
            persoonsgegevens die we van je hebben, inclusief alle gegevens die
            je ons hebt gegeven. Je kan ook verzoeken dat we deze
            persoonsgegevens die we van je hebben verwijderen. Dit bevat geen
            gegevens die we verplicht moeten bewaren in verband met
            administratieve, wettelijke of beveiligingsdoeleinden.
          </p>
          <h2 className={styles["modal-window__subheading"]}>
            Naar waar je gegevens verzonden worden
          </h2>
          <p className={styles["modal-window__text"]}>
            Reacties van bezoekers kunnen door een geautomatiseerde spam
            detectie service geleid worden.
          </p>
        </div>
      </div>
    </main>
  );
}
