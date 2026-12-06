import { useTranslation } from "react-i18next";
import "./Home.scss";

const Home = () => {
    const { t } = useTranslation();

    return (
        <section className="home">
            <h2 className="home__title">{t("home.title")}</h2>
            <p className="home__empty">{t("home.empty")}</p>
        </section>
    );
};

export default Home;
