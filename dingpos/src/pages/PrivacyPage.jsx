import "./article.scss";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useTranslation } from "react-i18next";

function PrivacyPage() {
  const { t } = useTranslation();

  return (
    <>
      <Navbar />
      <main id="main" className="page">
        <div className="shell shell--narrow">
          <article className="article legal">
            <header className="legal__head">
              <h1>{t("privacy.title")}</h1>
              <p className="legal__date">{t("privacy.effective_date")}</p>
            </header>

            <section className="prose legal__section">
              <p>{t("privacy.intro")}</p>
            </section>

            <section className="prose legal__section">
              <h2>{t("privacy.local_storage.title")}</h2>
              <p>{t("privacy.local_storage.desc")}</p>
              <ul>
                <li>{t("privacy.local_storage.items.0")}</li>
                <li>{t("privacy.local_storage.items.1")}</li>
                <li>{t("privacy.local_storage.items.2")}</li>
                <li>{t("privacy.local_storage.items.3")}</li>
                <li>{t("privacy.local_storage.items.4")}</li>
              </ul>
            </section>

            <section className="prose legal__section">
              <h2>{t("privacy.cloud_backup.title")}</h2>
              <p>{t("privacy.cloud_backup.desc")}</p>
            </section>

            <section className="prose legal__section">
              <h2>{t("privacy.no_collection.title")}</h2>
              <p>{t("privacy.no_collection.desc")}</p>
              <ul>
                <li>{t("privacy.no_collection.items.0")}</li>
                <li>{t("privacy.no_collection.items.1")}</li>
                <li>{t("privacy.no_collection.items.2")}</li>
                <li>{t("privacy.no_collection.items.3")}</li>
              </ul>
            </section>

            <section className="prose legal__section">
              <h2>{t("privacy.camera.title")}</h2>
              <p>{t("privacy.camera.desc")}</p>
            </section>

            <section className="prose legal__section">
              <h2>{t("privacy.ai_assistant.title")}</h2>
              <p>{t("privacy.ai_assistant.desc")}</p>
              <p>{t("privacy.ai_assistant.sends")}</p>
              <ul>
                {t("privacy.ai_assistant.items", { returnObjects: true }).map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
              <p>{t("privacy.ai_assistant.not_sent")}</p>
              <p>{t("privacy.ai_assistant.server")}</p>
              <p>{t("privacy.ai_assistant.deletion")}</p>
            </section>

            <section className="prose legal__section">
              <h2>{t("privacy.subscription.title")}</h2>
              <p>{t("privacy.subscription.desc")}</p>
            </section>

            <section className="prose legal__section">
              <h2>{t("privacy.analytics.title")}</h2>
              <p>{t("privacy.analytics.desc")}</p>
              <ul>
                <li>{t("privacy.analytics.items.0")}</li>
                <li>{t("privacy.analytics.items.1")}</li>
                <li>{t("privacy.analytics.items.2")}</li>
                <li>{t("privacy.analytics.items.3")}</li>
              </ul>
              <p>{t("privacy.analytics.note")}</p>
            </section>

            <section className="prose legal__section">
              <h2>{t("privacy.apple_ads.title")}</h2>
              <p>{t("privacy.apple_ads.desc")}</p>
            </section>

            <section className="prose legal__section">
              <h2>{t("privacy.support.title")}</h2>
              <p>{t("privacy.support.desc")}</p>
            </section>

            <section className="prose legal__section">
              <h2>{t("privacy.children.title")}</h2>
              <p>{t("privacy.children.desc")}</p>
            </section>

            <section className="prose legal__section">
              <h2>{t("privacy.retention.title")}</h2>
              <p>{t("privacy.retention.desc")}</p>
            </section>

            <section className="prose legal__section">
              <h2>{t("privacy.website.title")}</h2>
              <p>{t("privacy.website.desc")}</p>
              <ul>
                {t("privacy.website.items", { returnObjects: true }).map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="prose legal__section">
              <h2>{t("privacy.gdpr.title")}</h2>
              <p>{t("privacy.gdpr.desc")}</p>
              <ul>
                {t("privacy.gdpr.items", { returnObjects: true }).map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="prose legal__section">
              <h2>{t("privacy.changes.title")}</h2>
              <p>{t("privacy.changes.desc")}</p>
            </section>

            <section className="prose legal__section">
              <h2>{t("privacy.contact.title")}</h2>
              <p>
                {t("privacy.contact.desc")}{" "}
                <a href="mailto:alustudio14@gmail.com">alustudio14@gmail.com</a>
              </p>
            </section>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default PrivacyPage;
