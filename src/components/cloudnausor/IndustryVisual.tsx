import { Icon, type IconName } from "./Icon";

/** Lightweight, code-native sculptures: no additional WebGL contexts or assets. */
export function IndustryVisual({ kind }: { kind: IconName }) {
  return (
    <div className={`cn-sector-art cn-sector-art-${kind}`} aria-hidden="true">
      <div className="cn-sector-halo" />
      <div className="cn-sector-floor" />
      {kind === "people" ? (
        <div className="cn-sector-profiles">
          <div className="cn-sector-profile cn-sector-profile-back">
            <Icon name="person" />
            <i />
            <i />
          </div>
          <div className="cn-sector-profile">
            <span>
              <Icon name="person" />
            </span>
            <i />
            <i />
            <b>
              <Icon name="check" />
            </b>
          </div>
        </div>
      ) : kind === "briefcase" ? (
        <div className="cn-sector-workspace">
          <div className="cn-sector-calendar">
            <div className="cn-sector-window">
              <i />
              <i />
              <i />
            </div>
            <div className="cn-sector-dates">
              {Array.from({ length: 12 }, (_, index) => (
                <i key={index} />
              ))}
            </div>
          </div>
          <span className="cn-sector-case">
            <Icon name="briefcase" />
          </span>
        </div>
      ) : kind === "voice" ? (
        <div className="cn-sector-conversation">
          <div className="cn-sector-wave">
            {[22, 40, 60, 34, 72, 48, 25].map((height, index) => (
              <i key={index} style={{ height }} />
            ))}
          </div>
          <div className="cn-sector-message">
            <span />
            <i />
            <i />
          </div>
          <div className="cn-sector-message cn-sector-message-back">
            <span />
            <i />
            <i />
          </div>
        </div>
      ) : (
        <div className="cn-sector-data">
          <div className="cn-sector-database">
            <i />
            <i />
            <i />
          </div>
          <div className="cn-sector-chart">
            <i />
            <i />
            <i />
            <i />
          </div>
          <span className="cn-sector-data-tile">
            <Icon name="layers" />
          </span>
        </div>
      )}
    </div>
  );
}
