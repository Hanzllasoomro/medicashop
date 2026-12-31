import { url } from "./data";
export default function NotFound() {
  return (
    <div className="wrap space error">
      <strong>404</strong>
      <div>
        <h1>Page not found</h1>
        <p>The page you are looking for may have been moved or removed.</p>
        <a className="btn" href={url()}>
          Back Home ↗
        </a>
      </div>
    </div>
  );
}
