import { HiArrowRight } from "react-icons/hi";
import Button from "../components/common/Button";
import notFoundContent from "../content/notFound.json";
import { resolveImage } from "../utils/assetResolver";

export default function NotFound() {
  const imageSrc = resolveImage(notFoundContent.image);

  return (
    <section className="notfound-page">
      <div className="notfound-inner">
        <div className="notfound-img">
          <img
            src={imageSrc}
            alt={notFoundContent.imageAlt || "404 - Page Not Found"}
          />
        </div>

        <h2 className="notfound-subtitle">{notFoundContent.subtitle}</h2>

        <p className="notfound-text">{notFoundContent.description}</p>

        {notFoundContent.cta && (
          <Button icon={<HiArrowRight />} to={notFoundContent.cta.to}>
            {notFoundContent.cta.label}
          </Button>
        )}
      </div>
    </section>
  );
}
