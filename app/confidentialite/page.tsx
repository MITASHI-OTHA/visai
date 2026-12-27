import Link from "next/link";
import "./privacy.css";

export const metadata = {
  title: "Politique de confidentialité · Visai",
  description:
    "Traitements locaux et choix de confidentialité de Visai v0.11.9, version gratuite pour Chrome et Dot.",
};

export default function Privacy() {
  return (
    <main className="container privacy">
      <article>
        <p className="privacy-kicker">
          Visai · Extension Chrome gratuite · v0.11.9
        </p>
        <h1>Politique de confidentialité</h1>
        <p>Dernière mise à jour le 27 décembre 2026.</p>
        <p>
          Cette politique concerne exclusivement la version gratuite Visai
          v0.11.9 destinée au Chrome Web Store. Elle décrit les traitements
          effectués par cette extension pour animer les robots Nova, Onyx et
          Luna pendant l’utilisation de ChatGPT et de son interface Dot sur les pages /dots/.
          Aucun compte Visai ni paiement
          n’est requis. Les fonctionnalités Premium, les avatars humains et
          l’import de modèles ne sont pas disponibles dans cette version.
        </p>

        <h2>Éditeur et contact</h2>
        <p>
          Anthony MITASHI OTHA est l’éditeur de Visai et le responsable des
          traitements propres à l’extension décrits ici. Pour toute question ou
          demande relative à vos données, écrivez à{" "}
          <a href="mailto:mitashi.anthony@gmail.com">
            mitashi.anthony@gmail.com
          </a>
          .
        </p>

        <h2>Consentement dans la fenêtre de l’avatar</h2>
        <p>
          En l’absence d’accord déjà enregistré, la fenêtre de l’avatar affiche
          directement une demande de consentement. Nova peut être affiché et
          des effets sonores d’interface joués, mais la capture de l’onglet et
          la détection de son activité ne démarrent pas avant votre acceptation.
          Les paramètres sont alors indisponibles. Fermer la fenêtre sans cliquer
          sur « Accepter » n’enregistre aucun accord.
        </p>
        <p>
          Après votre clic sur « Accepter », Visai enregistre votre accord
          localement et tente de démarrer sur l’onglet choisi s’il est toujours
          compatible. Si l’onglet n’est plus disponible, vous êtes invité à ouvrir
          ChatGPT ou Dot et à cliquer de nouveau sur Visai. Si la capture audio
          est refusée par Chrome, le mode écrit peut rester disponible.
          Un accord déjà enregistré reste valable jusqu’à son retrait.
        </p>

        <h2>Audio de l’onglet et animation des lèvres</h2>
        <p>
          Après votre accord préalable et le lancement de Visai sur un onglet
          ChatGPT ou Dot, l’extension capture le son de cet onglet pour calculer
          localement son niveau, ses caractéristiques acoustiques et une
          estimation des mouvements de bouche. Ces signaux commandent
          l’animation du visage. Cette estimation n’est ni une transcription des
          paroles ni une identification du locuteur. Le son capturé est
          également restitué localement pour que vous puissiez continuer à
          l’entendre.
        </p>
        <p>
          Le flux peut inclure tout son joué par l’onglet sélectionné. Visai ne
          capture pas le son de tous vos onglets et ne réalise pas
          d’enregistrement audio sur disque.
        </p>

        <h2>Activité ChatGPT et Dot et réponses écrites</h2>
        <p>
          Pour animer la frappe et les états d’attente, Visai observe localement
          les éléments de l’interface ChatGPT, leur visibilité et leurs
          changements, ainsi que les actions d’envoi et d’arrêt. Il détecte
          aussi le début, la fin ou l’échec des requêtes de génération sur des
          routes ChatGPT précises.
        </p>
        <p>
          Pour Dot, Visai utilise un adaptateur local sur les pages /dots/ des
          domaines ChatGPT autorisés. Il observe les commandes d’envoi et d’arrêt
          ainsi que les changements de structure dans la zone de réponse, en
          excluant les champs de saisie et les contrôles. Il utilise aussi des
          délais d’attente lorsqu’aucun marqueur explicite n’est disponible. Il
          ne lit pas le texte des messages. La détection des recherches et de
          la fin de génération dans Dot peut être approximative.
        </p>
        <p>
          Le détecteur utilise la structure de la page, les changements de
          nœuds, leur présence ou leur longueur, des attributs d’interface et
          des horodatages. Il ne lit pas le texte de vos questions ou réponses.
          L’observation réseau porte sur des métadonnées techniques telles que
          l’URL, la méthode, l’identifiant de requête et l’onglet concerné.
          Visai n’intercepte ni les corps de requête et de réponse, ni leurs
          en-têtes. L’extension ne conserve pas d’historique de vos
          conversations ou de votre navigation.
        </p>

        <h2>Microphone et webcam facultatifs</h2>
        <p>
          Le microphone est désactivé tant que vous n’activez pas « Écoute
          locale (micro) » dans les paramètres et n’accordez pas l’autorisation
          demandée par Chrome. Il sert à détecter localement si vous parlez pour
          adapter l’attitude de l’avatar. Le signal est analysé en mémoire, sans
          transcription, identification vocale ou enregistrement.
        </p>
        <p>
          La webcam est également facultative. Après activation de « Caméra » et
          autorisation de Chrome, elle affiche votre retour vidéo dans la
          fenêtre Visai. L’extension ne réalise ni enregistrement vidéo ni
          reconnaissance faciale. Ces fonctions peuvent rester désactivées sans
          empêcher l’utilisation des robots gratuits.
        </p>

        <h2>Données conservées et durée de conservation</h2>
        <ul>
          <li>
            <strong>Audio, microphone et vidéo.</strong> Les flux et
            échantillons nécessaires au traitement restent en mémoire pendant
            leur utilisation. Les pistes sont arrêtées et les ressources
            d’analyse libérées à l’arrêt de la fonction ou de la session. Aucun
            fichier audio ou vidéo et aucune archive de ces flux ne sont créés
            par Visai.
          </li>
          <li>
            <strong>État technique temporaire.</strong> Les identifiants
            d’onglet et de fenêtre, l’état de capture, les horodatages et les
            indicateurs d’activité sont maintenus en mémoire ou dans le stockage
            de session de l’extension. L’arrêt réinitialise l’état de capture et
            les requêtes suivies. Ce stockage de session est temporaire, il est
            effacé par Chrome à la fin de la session du navigateur.
          </li>
          <li>
            <strong>Préférences et accord.</strong> L’avatar choisi, les
            réglages d’animation, les sons, le mode de conversation, l’épinglage
            et l’accord préalable sont enregistrés dans le stockage local de
            l’extension sur votre appareil. Ils persistent entre les sessions,
            sans échéance automatique, jusqu’à modification, retrait de l’accord
            pour ce dernier, ou suppression des données de l’extension. Ils ne
            sont pas synchronisés par Visai au moyen du stockage synchronisé
            Chrome.
          </li>
        </ul>

        <h2>Finalités et choix</h2>
        <p>
          Les traitements servent uniquement à animer l’avatar, à afficher le
          retour caméra si vous le choisissez, à faire fonctionner la fenêtre et
          à retrouver vos préférences. L’analyse de l’onglet repose sur votre
          accord explicite préalable. L’écoute du microphone et la webcam
          nécessitent en plus votre activation volontaire et les autorisations
          du navigateur. Les réglages locaux servent à conserver vos choix de
          fonctionnement. Vous pouvez retirer votre accord à tout moment. Ce
          retrait n’affecte pas les traitements déjà effectués.
        </p>

        <h2>Arrêter, retirer l’accord et supprimer les données</h2>
        <ol>
          <li>
            <strong>Arrêter une session complète.</strong> Ouvrez les paramètres
            Visai, puis « Général » et cliquez sur « Arrêter » dans « Session
            Visai ». Vous pouvez aussi fermer la fenêtre Visai d’origine. Cela
            arrête l’analyse de l’onglet, le détecteur d’activité, le microphone
            et la caméra. Fermer l’onglet source ou quitter les domaines ChatGPT autorisés arrête
            également la session. Une simple coupure du flux audio peut laisser
            le mode écrit disponible. Couper les bruitages n’arrête pas la
            capture.
          </li>
          <li>
            <strong>Arrêter seulement le microphone ou la caméra.</strong>{" "}
            Désactivez respectivement « Écoute locale (micro) » ou « Caméra »
            dans les paramètres. Les pistes correspondantes sont arrêtées. Vous
            pouvez aussi retirer leurs autorisations dans les réglages de
            Chrome.
          </li>
          <li>
            <strong>Retirer votre accord.</strong> Dans les paramètres, ouvrez «
            Général », puis « Confidentialité et accord » et « Gérer ». Cliquez
            sur « Retirer mon accord et arrêter Visai ». L’accord enregistré est
            supprimé et Visai s’arrête. Un nouvel accord sera nécessaire pour
            relancer Visai. La page « Gérer » permet le retrait de l’accord ;
            son acceptation s’effectue dans la fenêtre de l’avatar.
          </li>
          <li>
            <strong>Supprimer les données locales.</strong> Retirer l’accord ne
            supprime pas les autres préférences. Pour supprimer l’ensemble du
            stockage propre à Visai, ouvrez <code>chrome://extensions</code>,
            recherchez Visai et choisissez « Supprimer ». Une réinstallation
            repart avec les réglages par défaut et demande à nouveau l’accord.
            Désactiver l’extension ou vider seulement le cache et l’historique
            de navigation ne supprime pas ses préférences locales. Cette
            suppression n’efface pas vos échanges chez ChatGPT.
          </li>
        </ol>
        <p>
          Si la fenêtre reste épinglée, utilisez « Arrêter » dans les paramètres
          pour arrêter explicitement la session. Les autorisations microphone et
          caméra déjà accordées dans Chrome se gèrent séparément de l’accord
          Visai.
        </p>

        <h2>Destinataires et usages exclus</h2>
        <p>
          La version examinée ne transmet pas les conversations, les signaux
          d’activité, l’audio, la vidéo, les préférences ou l’accord à un
          serveur Visai ou à un outil de suivi. Les messages techniques
          circulent uniquement entre les composants locaux de l’extension. Les
          sons et ressources utilisés par la version gratuite sont fournis avec
          l’extension.
        </p>
        <p>
          Visai n’enregistre pas vos conversations ni vos flux audio ou vidéo.
          Il ne vend pas vos données, ne les utilise pas pour de la publicité
          ciblée, pour établir un profil publicitaire, pour évaluer votre
          solvabilité ou pour une décision de crédit. Aucun système d’analyse
          d’audience ou de publicité n’est intégré à cette version de
          l’extension.
        </p>

        <h2>ChatGPT, Chrome et ce site</h2>
        <p>
          Vos échanges avec ChatGPT et les fonctions vocales que vous y activez
          sont traités par OpenAI selon ses propres conditions et sa{" "}
          <a href="https://openai.com/policies/privacy-policy/">
            politique de confidentialité
          </a>
          . Les déclarations sur l’absence de transmission par Visai ne
          décrivent pas les échanges nécessaires au service ChatGPT.
        </p>
        <p>
          Chrome gère les permissions, le stockage, l’installation et la
          distribution via le Chrome Web Store. Ses éventuels traitements de
          compte, de diagnostic et de synchronisation dépendent de vos réglages
          et de la{" "}
          <a href="https://policies.google.com/privacy">politique Google</a>.
          Ils ne sont pas pilotés par Visai. Vous pouvez consulter la{" "}
          <a href="https://developer.chrome.com/docs/extensions/reference/api/storage">
            documentation Chrome sur le stockage des extensions
          </a>
          .
        </p>
        <p>
          Cette page concerne l’extension. Sa consultation sur le site hébergé
          par Netlify génère les échanges techniques nécessaires à l’affichage
          d’une page web. Elle ne donne au site aucun accès aux données locales
          de votre extension.
        </p>

        <h2>Vos droits</h2>
        <p>
          Vous pouvez demander des informations, l’accès, la rectification ou
          l’effacement de vos données, la limitation du traitement et, lorsque
          ces droits s’appliquent, la portabilité et l’opposition. Vous pouvez
          retirer votre accord comme indiqué ci-dessus. L’éditeur ne reçoit pas
          les données locales de votre extension et ne peut pas les consulter ou
          les effacer à distance.
        </p>
        <p>
          Pour exercer vos droits ou obtenir de l’aide, contactez{" "}
          <a href="mailto:mitashi.anthony@gmail.com">
            mitashi.anthony@gmail.com
          </a>
          . Si vous écrivez par e-mail, votre adresse et votre message sont
          reçus pour traiter votre demande. N’y joignez pas vos conversations,
          enregistrements ou autres informations sensibles. Vous pouvez
          également adresser une réclamation à la{" "}
          <a href="https://www.cnil.fr/fr/adresser-une-plainte">CNIL</a> ou à
          l’autorité de protection des données de votre pays.
        </p>
        <p>
          Toute évolution des traitements au-delà de cette version devra être
          accompagnée d’une information mise à jour. Les futures fonctionnalités
          Premium ne sont pas couvertes comme des fonctionnalités disponibles.
        </p>
        <Link href="/">Retour à l’accueil</Link>
      </article>
    </main>
  );
}
