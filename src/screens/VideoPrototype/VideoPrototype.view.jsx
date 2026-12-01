// Generated from the design canvas (Main.dc.html): markup for VideoPrototype.
// The state/behaviour lives in ./VideoPrototype.jsx; `v` is what its renderVals() returns.
import { Fragment } from 'react';
import { DS } from '../../design-system/ds';
import { css, hostStyle, s, t } from '../../lib/dc';

export default function VideoPrototypeView(v) {
  return (
    <>
      <div
        data-ltroot="1"
        data-w={v.rootW}
        data-h={v.rootH}
        className={v.devCls}
        style={{
          '--lt-colw': `${s(v.colWpx)}`,
          width: `${s(v.rootW)}px`,
          height: `${s(v.rootH)}px`,
          display: 'flex',
          background: 'var(--background-secondary-enable)',
          fontFamily: 'var(--font-sans)',
          color: 'var(--content-base-enable)',
        }}
      >
        <nav
          aria-label="Menu de la présentation"
          style={{
            width: '230px',
            flex: 'none',
            padding: '28px 14px 20px 18px',
            display: 'flex',
            flexDirection: 'column',
            gap: '2px',
            fontFamily: 'var(--font-sans)',
            overflowY: 'auto',
            scrollbarWidth: 'none',
          }}
        >
          <p
            style={{
              margin: '0 0 6px 12px',
              fontSize: 'var(--text-xs-font-size)',
              lineHeight: 'var(--text-xs-line-height)',
              fontWeight: '600',
              letterSpacing: '.06em',
              textTransform: 'uppercase',
              color: 'var(--content-secondary-enable)',
            }}
          >
            Home et vidéo
          </p>
          {(v.protoMenu || []).map((pm1, i1) => (
            <Fragment key={i1}>
              <a href="Main.dc.html" onClick={pm1?.go} aria-current={pm1?.cur} style={css(pm1?.style)}>
                {t(pm1?.label)}
              </a>
            </Fragment>
          ))}
          <p
            style={{
              margin: '14px 0 6px 12px',
              fontSize: 'var(--text-xs-font-size)',
              lineHeight: 'var(--text-xs-line-height)',
              fontWeight: '600',
              letterSpacing: '.06em',
              textTransform: 'uppercase',
              color: 'var(--content-secondary-enable)',
            }}
          >
            Appareils
          </p>
          {(v.devLinks || []).map((dl2, i2) => (
            <Fragment key={i2}>
              <a href={dl2?.href} aria-current={dl2?.cur} style={css(dl2?.style)}>
                {t(dl2?.label)}
              </a>
            </Fragment>
          ))}
          <p
            style={{
              margin: '14px 0 6px 12px',
              fontSize: 'var(--text-xs-font-size)',
              lineHeight: 'var(--text-xs-line-height)',
              fontWeight: '600',
              letterSpacing: '.06em',
              textTransform: 'uppercase',
              color: 'var(--content-secondary-enable)',
            }}
          >
            Explorations
          </p>
          <a
            href="ArticleAugmente.dc.html"
            aria-current="false"
            style={{
              height: '32px',
              padding: '0 12px',
              borderRadius: '9999px',
              display: 'flex',
              alignItems: 'center',
              fontSize: 'var(--text-sm-font-size)',
              textDecoration: 'none',
              fontFamily: 'var(--font-sans)',
              background: 'transparent',
              color: 'var(--content-base-enable)',
              fontWeight: '500',
            }}
          >
            Article augmenté
          </a>
          <a
            href="PlaceVideo.dc.html"
            aria-current="false"
            style={{
              height: '32px',
              padding: '0 12px',
              borderRadius: '9999px',
              display: 'flex',
              alignItems: 'center',
              fontSize: 'var(--text-sm-font-size)',
              textDecoration: 'none',
              fontFamily: 'var(--font-sans)',
              background: 'transparent',
              color: 'var(--content-base-enable)',
              fontWeight: '500',
            }}
          >
            Place de la vidéo
          </a>
          <a
            href="DeskShort.dc.html"
            aria-current="false"
            style={{
              height: '32px',
              padding: '0 12px',
              borderRadius: '9999px',
              display: 'flex',
              alignItems: 'center',
              fontSize: 'var(--text-sm-font-size)',
              textDecoration: 'none',
              fontFamily: 'var(--font-sans)',
              background: 'transparent',
              color: 'var(--content-base-enable)',
              fontWeight: '500',
            }}
          >
            Miniature vidéo · Outil du desk
          </a>
          <p
            style={{
              margin: '14px 0 6px 12px',
              fontSize: 'var(--text-xs-font-size)',
              lineHeight: 'var(--text-xs-line-height)',
              fontWeight: '600',
              letterSpacing: '.06em',
              textTransform: 'uppercase',
              color: 'var(--content-secondary-enable)',
            }}
          >
            Archives
          </p>
          <button onClick={v.openMosaicArchive} style={css(v.mosArchStyle)}>
            Page Vidéo · mosaïque
          </button>
        </nav>
        <div
          style={{ position: 'relative', flex: '1', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <div
            style={{
              position: 'absolute',
              top: '16px',
              right: '16px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-end',
              gap: '6px',
            }}
          >
            <button
              data-orient="1"
              onClick={v.toggleOrient}
              aria-pressed={v.landPressed}
              disabled={v.orientOff}
              style={{
                height: '40px',
                padding: '0 14px 0 10px',
                border: '1px solid var(--border-base-enable)',
                borderRadius: '9999px',
                background: 'var(--background-base-enable)',
                color: 'var(--content-base-enable)',
                fontFamily: 'var(--font-sans)',
                fontSize: 'var(--text-sm-font-size)',
                fontWeight: '500',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                cursor: 'pointer',
                opacity: `${s(v.orientOpacity)}`,
              }}
            >
              <svg
                aria-hidden="true"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="7" y="3" width="10" height="18" rx="2" />
                <path d="M20 9a8 8 0 0 1-2 7.5M18 16.5V13M18 16.5h-3.5" />
              </svg>
              {t(v.orientLabel)}
            </button>
            {v.onHomePage ? (
              <>
                <button
                  aria-pressed={v.revueBtn?.on}
                  onClick={v.revueBtn?.go}
                  style={{
                    marginTop: '14px',
                    height: '36px',
                    padding: '0 14px',
                    border: '1px solid var(--border-base-enable)',
                    borderRadius: '9999px',
                    background: `${s(v.revueBtn?.bg)}`,
                    color: `${s(v.revueBtn?.fg)}`,
                    fontFamily: 'var(--font-sans)',
                    fontSize: 'var(--text-sm-font-size)',
                    fontWeight: '500',
                    cursor: 'pointer',
                  }}
                >
                  Revue du matin / du soir
                </button>
              </>
            ) : null}
            {v.onRevue ? (
              <>
                <div
                  role="radiogroup"
                  aria-label="Édition de la revue"
                  style={{
                    marginTop: '14px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-end',
                    gap: '6px',
                    maxWidth: '220px',
                  }}
                >
                  <span
                    style={{
                      fontSize: 'var(--text-xs-font-size)',
                      lineHeight: 'var(--text-xs-line-height)',
                      fontWeight: '600',
                      color: 'var(--content-base-enable)',
                    }}
                  >
                    Revue
                  </span>
                  <div
                    style={{
                      display: 'flex',
                      gap: '4px',
                      padding: '4px',
                      borderRadius: '9999px',
                      background: 'var(--background-secondary-enable)',
                    }}
                  >
                    {(v.revModes || []).map((rm3, i3) => (
                      <Fragment key={i3}>
                        <button role="radio" onClick={rm3?.go} aria-checked={rm3?.on} style={css(rm3?.style)}>
                          {t(rm3?.label)}
                        </button>
                      </Fragment>
                    ))}
                  </div>
                  <span
                    style={{
                      fontSize: 'var(--text-xs-font-size)',
                      lineHeight: 'var(--text-xs-line-height)',
                      color: 'var(--content-secondary-enable)',
                      textAlign: 'right',
                    }}
                  >
                    Swipe ou molette dans le lecteur pour passer à la vidéo suivante.
                  </span>
                </div>
              </>
            ) : null}
            {v.onFmt ? (
              <>
                <div
                  role="radiogroup"
                  aria-label="Format de la vidéo"
                  style={{
                    marginTop: '14px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-end',
                    gap: '6px',
                  }}
                >
                  <span
                    style={{
                      fontSize: 'var(--text-xs-font-size)',
                      lineHeight: 'var(--text-xs-line-height)',
                      fontWeight: '600',
                      color: 'var(--content-base-enable)',
                    }}
                  >
                    Format
                  </span>
                  <div
                    style={{
                      display: 'flex',
                      gap: '4px',
                      padding: '4px',
                      borderRadius: '9999px',
                      background: 'var(--background-secondary-enable)',
                    }}
                  >
                    {(v.fmtModes || []).map((fm4, i4) => (
                      <Fragment key={i4}>
                        <button
                          role="radio"
                          aria-checked={fm4?.on}
                          aria-disabled={fm4?.dis}
                          onClick={fm4?.go}
                          style={{
                            height: '32px',
                            padding: '0 12px',
                            border: '0',
                            borderRadius: '9999px',
                            fontFamily: 'var(--font-sans)',
                            fontSize: 'var(--text-sm-font-size)',
                            fontWeight: '500',
                            cursor: `${s(fm4?.cur)}`,
                            opacity: `${s(fm4?.op)}`,
                            background: `${s(fm4?.bg)}`,
                            color: `${s(fm4?.fg)}`,
                          }}
                        >
                          {t(fm4?.label)}
                        </button>
                      </Fragment>
                    ))}
                  </div>
                </div>
              </>
            ) : null}
          </div>
          <div
            style={{
              padding: `${s(v.framePad)}px`,
              background: 'var(--background-static-dark-raised)',
              borderRadius: `${s(v.frameR)}px`,
              boxShadow: 'var(--shadow-2xl)',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {v.isDeskDev ? (
              <>
                <div
                  aria-hidden="true"
                  style={{
                    height: '40px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '0 14px',
                    background: 'var(--background-secondary-enable)',
                    borderRadius: '12px 12px 0 0',
                    color: 'var(--content-secondary-enable)',
                    fontFamily: 'var(--font-sans)',
                    fontSize: 'var(--text-xs-font-size)',
                  }}
                >
                  <span
                    style={{
                      width: '12px',
                      height: '12px',
                      borderRadius: '50%',
                      background: 'var(--border-base-enable)',
                    }}
                  />
                  <span
                    style={{
                      width: '12px',
                      height: '12px',
                      borderRadius: '50%',
                      background: 'var(--border-base-enable)',
                    }}
                  />
                  <span
                    style={{
                      width: '12px',
                      height: '12px',
                      borderRadius: '50%',
                      background: 'var(--border-base-enable)',
                    }}
                  />
                  <span
                    style={{
                      flex: '1',
                      maxWidth: '520px',
                      margin: '0 auto',
                      height: '26px',
                      borderRadius: '9999px',
                      background: 'var(--background-base-enable)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    letemps.ch
                  </span>
                  <span style={{ width: '60px' }} />
                </div>
              </>
            ) : null}
            <div
              className={`${s(v.touchCls)} lt-phone`}
              style={{
                position: 'relative',
                overflow: 'hidden',
                width: `${s(v.fw)}px`,
                height: `${s(v.fh)}px`,
                borderRadius: `${s(v.innerR)}`,
                background: 'var(--background-page-base)',
                display: 'flex',
                flexDirection: 'column',
                transition: 'width .5s ease, height .5s ease',
              }}
            >
              {v.showIsland ? (
                <>
                  <span
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      zIndex: '60',
                      left: '50%',
                      top: '11px',
                      transform: 'translateX(-50%)',
                      width: '120px',
                      height: '34px',
                      borderRadius: '20px',
                      background: 'var(--background-static-dark-raised)',
                    }}
                  />
                </>
              ) : null}
              <div
                style={{ position: 'relative', flex: '1', minHeight: '0', display: 'flex', flexDirection: 'column' }}
              >
                {v.isHome ? (
                  <>
                    <div
                      style={{
                        position: 'relative',
                        flex: '1',
                        minHeight: '0',
                        display: 'flex',
                        flexDirection: 'column',
                      }}
                    >
                      <div
                        data-ownscroll="1"
                        ref={v.homeScRef}
                        onScroll={v.onHomeScroll}
                        onPointerDown={v.homeDown}
                        onPointerMove={v.homeMove}
                        onPointerUp={v.homeUp}
                        onPointerCancel={v.homeUp}
                        style={{
                          userSelect: 'none',
                          WebkitUserSelect: 'none',
                          WebkitTouchCallout: 'none',
                          flex: '1',
                          minHeight: '0',
                          overflowY: 'auto',
                          overflowX: 'hidden',
                          overscrollBehavior: 'contain',
                          scrollbarWidth: 'none',
                          display: 'flex',
                          flexDirection: 'column',
                          paddingBottom: '96px',
                          background: 'var(--background-page-base)',
                        }}
                      >
                        <div
                          ref={v.navRef}
                          style={{
                            position: 'sticky',
                            top: '0',
                            zIndex: '10',
                            transition: 'transform .25s ease',
                            background: 'var(--background-base-enable)',
                            paddingTop: `${s(v.topPad)}px`,
                          }}
                        >
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              height: '56px',
                              padding: '0 8px 0 16px',
                              background: 'var(--background-base-enable)',
                            }}
                          >
                            <div style={{ flex: '1', display: 'flex', justifyContent: 'flex-start' }}>
                              <img
                                src="/media/daa83a36bd4b2e064404085c2a28ae9b.svg"
                                alt="Le Temps"
                                style={{
                                  width: '136px',
                                  height: '20px',
                                  objectFit: 'contain',
                                  objectPosition: 'left center',
                                  display: 'block',
                                }}
                              />
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
                              <button
                                aria-label="Se connecter"
                                style={{
                                  width: '44px',
                                  height: '44px',
                                  border: '0',
                                  background: 'transparent',
                                  borderRadius: '100px',
                                  cursor: 'pointer',
                                  color: 'var(--content-base-enable)',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                }}
                              >
                                <DS.Glyph name="User" size="20" />
                              </button>
                              <DS.Button variant="premium" size="sm">
                                S’abonner
                              </DS.Button>
                            </div>
                          </div>
                          <DS.Tabs selected={v.zero} />
                        </div>
                        <div
                          ref={v.feedRef}
                          className="lt-feed"
                          style={{
                            position: 'relative',
                            zIndex: '0',
                            isolation: 'isolate',
                            background: 'var(--background-page-base)',
                            padding: '16px',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '16px',
                          }}
                        >
                          <div
                            role="link"
                            tabIndex="0"
                            onClick={v.openRevue}
                            aria-label={`Ouvrir ${s(v.rev?.name)}`}
                            style={{
                              display: 'flex',
                              gap: '12px',
                              alignItems: 'flex-start',
                              width: '100%',
                              padding: '12px',
                              borderRadius: '8px',
                              background: 'var(--background-secondary-enable)',
                              color: 'var(--content-base-enable)',
                              fontFamily: 'var(--font-sans)',
                              cursor: 'pointer',
                            }}
                          >
                            <div
                              style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '4px' }}
                            >
                              <span
                                style={{
                                  fontSize: 'var(--text-xs-font-size)',
                                  lineHeight: 'var(--text-xs-line-height)',
                                  fontWeight: '600',
                                  letterSpacing: '.04em',
                                  color: 'var(--content-primary-enable)',
                                }}
                              >
                                BRIEFING
                              </span>
                              <span
                                style={{
                                  fontFamily: 'var(--font-heading)',
                                  fontSize: 'var(--text-heading-4-font-size)',
                                  lineHeight: 'var(--text-heading-4-line-height)',
                                  fontWeight: '500',
                                }}
                              >
                                {t(v.rev?.name)}
                              </span>
                              <span
                                style={{
                                  fontSize: 'var(--text-sm-font-size)',
                                  lineHeight: 'var(--text-sm-line-height)',
                                  color: 'var(--content-secondary-enable)',
                                }}
                              >
                                {t(v.rev?.homeSub)}
                              </span>
                            </div>
                            <div
                              className="lt-gifbox"
                              style={{
                                position: 'relative',
                                flex: 'none',
                                width: '122px',
                                aspectRatio: '16 / 9',
                                overflow: 'hidden',
                                background: 'var(--background-static-dark-raised)',
                              }}
                            >
                              <div className={`lt-mont ${s(v.rev?.cover?.fx)}`}>
                                <img src={v.rev?.cover?.s1} alt="" draggable="false" className="lt-m1" />
                                <img src={v.rev?.cover?.s2} alt="" draggable="false" className="lt-m2" />
                                <img src={v.rev?.cover?.s3} alt="" draggable="false" className="lt-m3" />
                                <span className="lt-fxl" aria-hidden="true" />
                              </div>
                              <button type="button" className="lt-vtag lt-vplay lt-sm" aria-label="Lire la vidéo">
                                <svg
                                  className="lt-ic-play"
                                  width="8"
                                  height="10"
                                  viewBox="0 0 8 10"
                                  fill="currentColor"
                                  aria-hidden="true"
                                >
                                  <path d="M0 0l8 5-8 5z" />
                                </svg>
                                <svg
                                  className="lt-ic-pause"
                                  width="8"
                                  height="10"
                                  viewBox="0 0 8 10"
                                  fill="currentColor"
                                  aria-hidden="true"
                                >
                                  <path d="M0 0h3v10H0zM5 0h3v10H5z" />
                                </svg>
                              </button>
                            </div>
                          </div>
                          <div style={{ margin: '0 -16px', padding: '0 16px' }}>
                            <DS.Carousel items={v.topItems} />
                          </div>
                          {(v.vb?.fort?.leads || []).map((vv5, i5) => (
                            <Fragment key={i5}>
                              <div
                                className="lt-lead"
                                data-gif={vv5?.key}
                                role="link"
                                tabIndex="0"
                                onClick={vv5?.read}
                                aria-label={vv5?.vtitle}
                                style={{
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '10px',
                                  cursor: 'pointer',
                                  borderBottom: '1px solid var(--border-secondary-enable)',
                                  paddingBottom: '16px',
                                }}
                              >
                                <div
                                  className="lt-gifbox"
                                  style={{
                                    position: 'relative',
                                    width: '100%',
                                    aspectRatio: '16 / 9',
                                    overflow: 'hidden',
                                    background: 'var(--background-static-dark-raised)',
                                  }}
                                >
                                  <div className={`lt-mont ${s(vv5?.fx)}`}>
                                    <img src={vv5?.s1} alt="" draggable="false" className="lt-m1" />
                                    <img src={vv5?.s2} alt="" draggable="false" className="lt-m2" />
                                    <img src={vv5?.s3} alt="" draggable="false" className="lt-m3" />
                                    <span className="lt-fxl" aria-hidden="true" />
                                  </div>
                                </div>
                                <h3
                                  style={{
                                    margin: '0',
                                    fontFamily: 'var(--font-heading)',
                                    fontWeight: '500',
                                    fontSize: 'var(--text-heading-2-font-size)',
                                    lineHeight: 'var(--text-heading-2-line-height)',
                                    color: 'var(--content-base-enable)',
                                    textWrap: 'pretty',
                                  }}
                                >
                                  {t(vv5?.vtitle)}
                                </h3>
                                <div
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    gap: '8px',
                                  }}
                                >
                                  <span
                                    style={{
                                      fontFamily: 'var(--font-sans)',
                                      fontSize: 'var(--text-xs-font-size)',
                                      lineHeight: 'var(--text-xs-line-height)',
                                      color: 'var(--content-tertiary-enable)',
                                    }}
                                  >
                                    {t(vv5?.rt)} min. de lecture
                                  </span>
                                  <DS.CardActions show={v.cardShow} />
                                </div>
                              </div>
                            </Fragment>
                          ))}
                          <div className="lt-notitle">
                            <DS.Section
                              variant="regions"
                              label="Le Temps fort"
                              mobile={v.mob}
                              items={v.vb?.fort?.rest}
                            />
                          </div>
                          <DS.Section variant="opinions" label="Chroniques" mobile={v.mob} />
                          <DS.Section variant="regions" mobile={v.mob} items={v.vb?.regions?.rest} />
                          {(v.vb?.regions?.list || []).map((vv6, i6) => (
                            <Fragment key={i6}>
                              <div
                                data-gif={vv6?.key}
                                role="link"
                                tabIndex="0"
                                onClick={vv6?.read}
                                aria-label={vv6?.vtitle}
                                style={{
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '10px',
                                  cursor: 'pointer',
                                  borderTop: '1px solid var(--border-secondary-enable)',
                                  paddingTop: '16px',
                                }}
                              >
                                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                                  <div
                                    style={{
                                      flex: '1',
                                      minWidth: '0',
                                      display: 'flex',
                                      flexDirection: 'column',
                                      gap: '8px',
                                    }}
                                  >
                                    <h3
                                      style={{
                                        margin: '0',
                                        fontFamily: 'var(--font-heading)',
                                        fontWeight: '500',
                                        fontSize: 'var(--text-heading-4-font-size)',
                                        lineHeight: 'var(--text-heading-4-line-height)',
                                        color: 'var(--content-base-enable)',
                                        textWrap: 'pretty',
                                      }}
                                    >
                                      {t(vv6?.vtitle)}
                                    </h3>
                                  </div>
                                  <div
                                    className="lt-gifbox"
                                    style={{
                                      position: 'relative',
                                      flex: 'none',
                                      width: '122px',
                                      aspectRatio: '16 / 9',
                                      overflow: 'hidden',
                                      background: 'var(--background-static-dark-raised)',
                                    }}
                                  >
                                    <div className={`lt-mont ${s(vv6?.fx)}`}>
                                      <img src={vv6?.s1} alt="" draggable="false" className="lt-m1" />
                                      <img src={vv6?.s2} alt="" draggable="false" className="lt-m2" />
                                      <img src={vv6?.s3} alt="" draggable="false" className="lt-m3" />
                                      <span className="lt-fxl" aria-hidden="true" />
                                    </div>
                                  </div>
                                </div>
                                <div
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    gap: '8px',
                                  }}
                                >
                                  <span
                                    style={{
                                      fontFamily: 'var(--font-sans)',
                                      fontSize: 'var(--text-xs-font-size)',
                                      lineHeight: 'var(--text-xs-line-height)',
                                      color: 'var(--content-tertiary-enable)',
                                    }}
                                  >
                                    {t(vv6?.rt)} min. de lecture
                                  </span>
                                  <DS.CardActions show={v.cardShow} />
                                </div>
                              </div>
                            </Fragment>
                          ))}
                          <DS.Section variant="suggestedRail" />
                          <section
                            data-home-vids="1"
                            style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%' }}
                          >
                            <DS.Title label="Vidéos" linkLabel="Voir plus" showLink={v.yes} />
                            <div
                              onScroll={v.hvOnScroll}
                              onPointerDown={v.hvDown}
                              onPointerMove={v.hvMove}
                              onPointerUp={v.hvUp}
                              onPointerCancel={v.hvUp}
                              style={{
                                margin: '0 -16px',
                                padding: '0 16px',
                                display: 'flex',
                                gap: '10px',
                                overflowX: 'auto',
                                scrollSnapType: 'x mandatory',
                                cursor: 'grab',
                                touchAction: 'pan-x pan-y',
                                overscrollBehaviorX: 'contain',
                                scrollPadding: '0 16px',
                                scrollbarWidth: 'none',
                              }}
                            >
                              {(v.homeVids || []).map((hv7, i7) => (
                                <Fragment key={i7}>
                                  <div
                                    role="link"
                                    tabIndex="0"
                                    aria-label={hv7?.aria}
                                    style={{
                                      flex: '0 0 calc(100% - 28px)',
                                      scrollSnapAlign: 'start',
                                      cursor: 'pointer',
                                    }}
                                  >
                                    <div
                                      data-hvmedia="1"
                                      style={{
                                        position: 'relative',
                                        width: '100%',
                                        aspectRatio: '4 / 5',
                                        overflow: 'hidden',
                                        borderRadius: '4px',
                                        background: 'var(--background-static-dark-raised)',
                                      }}
                                    >
                                      <img
                                        src={hv7?.poster}
                                        alt=""
                                        draggable="false"
                                        style={{
                                          position: 'absolute',
                                          inset: '0',
                                          width: '100%',
                                          height: '100%',
                                          objectFit: 'cover',
                                        }}
                                      />
                                      {hv7?.hasClip ? (
                                        <>
                                          <video
                                            data-hv={hv7?.i}
                                            src={hv7?.clip}
                                            muted
                                            loop
                                            playsInline
                                            preload="metadata"
                                            style={{
                                              position: 'absolute',
                                              inset: '0',
                                              width: '100%',
                                              height: '100%',
                                              objectFit: 'cover',
                                              pointerEvents: 'none',
                                            }}
                                          />
                                        </>
                                      ) : null}
                                      <div
                                        aria-hidden="true"
                                        style={{
                                          position: 'absolute',
                                          inset: '0',
                                          background:
                                            'linear-gradient(180deg, transparent 40%, color-mix(in srgb, var(--background-static-dark-raised) 90%, transparent) 100%)',
                                          pointerEvents: 'none',
                                        }}
                                      />
                                      {hv7?.showDur ? (
                                        <>
                                          <span
                                            style={{
                                              position: 'absolute',
                                              left: '10px',
                                              top: '10px',
                                              height: '24px',
                                              padding: '0 8px 0 4px',
                                              borderRadius: '9999px',
                                              background: 'var(--background-scrim)',
                                              color: 'var(--content-static-light)',
                                              fontSize: 'var(--text-xs-font-size)',
                                              fontWeight: '600',
                                              display: 'flex',
                                              alignItems: 'center',
                                              gap: '2px',
                                            }}
                                          >
                                            <DS.Glyph name="Play" size="16" />
                                            {t(hv7?.dur)}
                                          </span>
                                        </>
                                      ) : null}
                                      <div
                                        style={{
                                          position: 'absolute',
                                          left: '14px',
                                          right: '14px',
                                          bottom: '22px',
                                          display: 'flex',
                                          flexDirection: 'column',
                                          gap: '8px',
                                          color: 'var(--content-static-light)',
                                          pointerEvents: 'none',
                                        }}
                                      >
                                        <span
                                          style={{
                                            alignSelf: 'center',
                                            textAlign: 'center',
                                            padding: '3px 8px',
                                            borderRadius: '4px',
                                            background: 'var(--background-scrim)',
                                            fontSize: 'var(--text-sm-font-size)',
                                            lineHeight: 'var(--text-sm-line-height)',
                                            fontWeight: '500',
                                          }}
                                        >
                                          {t(hv7?.sub)}
                                        </span>
                                        <span
                                          style={{
                                            fontSize: 'var(--text-xs-font-size)',
                                            lineHeight: 'var(--text-xs-line-height)',
                                            fontWeight: '600',
                                            letterSpacing: '.04em',
                                            textTransform: 'uppercase',
                                          }}
                                        >
                                          Vidéo · {t(hv7?.rub)}
                                        </span>
                                        <span
                                          style={{
                                            fontFamily: 'var(--font-heading)',
                                            fontSize: 'var(--text-lg-font-size)',
                                            lineHeight: 'var(--text-lg-line-height)',
                                            fontWeight: '500',
                                            textWrap: 'pretty',
                                          }}
                                        >
                                          {t(hv7?.title)}
                                        </span>
                                      </div>
                                      <button
                                        type="button"
                                        data-hvmute="1"
                                        aria-label="Activer le son"
                                        style={{
                                          position: 'absolute',
                                          zIndex: '3',
                                          right: '6px',
                                          top: '6px',
                                          width: '44px',
                                          height: '44px',
                                          padding: '0',
                                          border: '0',
                                          borderRadius: '9999px',
                                          background: 'transparent',
                                          color: 'var(--content-static-light)',
                                          display: 'flex',
                                          alignItems: 'center',
                                          justifyContent: 'center',
                                          cursor: 'pointer',
                                          pointerEvents: 'auto',
                                        }}
                                      >
                                        <span
                                          style={{
                                            width: '32px',
                                            height: '32px',
                                            borderRadius: '9999px',
                                            background: 'var(--background-scrim)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                          }}
                                        >
                                          <span className="hvm-off" style={{ display: 'flex' }}>
                                            <DS.Glyph name="Mute" size="18" />
                                          </span>
                                          <span className="hvm-on" style={{ display: 'flex' }}>
                                            <DS.Glyph name="Volume" size="18" />
                                          </span>
                                        </span>
                                      </button>
                                      <div
                                        data-hvprog="1"
                                        data-scrub="1"
                                        role="slider"
                                        aria-label="Progression de la vidéo"
                                        style={{
                                          position: 'absolute',
                                          zIndex: '4',
                                          left: '0',
                                          right: '0',
                                          bottom: '0',
                                          height: '32px',
                                          display: 'flex',
                                          alignItems: 'flex-end',
                                          opacity: '0',
                                          transition: 'opacity .2s',
                                          pointerEvents: 'auto',
                                        }}
                                      >
                                        <div
                                          className="lt-trk"
                                          style={{
                                            width: '100%',
                                            background:
                                              'color-mix(in srgb, var(--content-static-light) 30%, transparent)',
                                          }}
                                        >
                                          <div
                                            data-fill="1"
                                            style={{
                                              height: '100%',
                                              width: '0%',
                                              background: 'var(--content-static-light)',
                                              transition: 'width .4s linear',
                                            }}
                                          />
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </Fragment>
                              ))}
                            </div>
                            <div
                              aria-hidden="true"
                              style={{
                                position: 'relative',
                                height: '4px',
                                margin: '0 auto',
                                width: '120px',
                                borderRadius: '9999px',
                                background: 'var(--border-secondary-enable)',
                                overflow: 'hidden',
                              }}
                            >
                              <div
                                data-hvthumb="1"
                                style={{
                                  position: 'absolute',
                                  top: '0',
                                  bottom: '0',
                                  left: `${s(v.hvBar?.left)}`,
                                  width: `${s(v.hvBar?.width)}`,
                                  borderRadius: '9999px',
                                  background: 'var(--content-base-enable)',
                                  transition: 'left .12s linear',
                                }}
                              />
                            </div>
                            <span
                              style={{
                                alignSelf: 'center',
                                marginTop: '-8px',
                                fontFamily: 'var(--font-sans)',
                                fontSize: 'var(--text-xs-font-size)',
                                lineHeight: 'var(--text-xs-line-height)',
                                color: 'var(--content-secondary-enable)',
                              }}
                              data-hvlabel="1"
                            >
                              {t(v.hvBar?.label)}
                            </span>
                          </section>
                          <DS.Section variant="editorsRail" />
                          <DS.Section
                            variant="dossier"
                            label="Guerre en Ukraine"
                            mobile={v.mob}
                            items={v.vb?.dossier?.rest}
                          />
                          {(v.vb?.dossier?.leads || []).map((vv8, i8) => (
                            <Fragment key={i8}>
                              <div
                                className="lt-lead"
                                data-gif={vv8?.key}
                                role="link"
                                tabIndex="0"
                                onClick={vv8?.read}
                                aria-label={vv8?.vtitle}
                                style={{
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '10px',
                                  cursor: 'pointer',
                                  borderTop: '1px solid var(--border-secondary-enable)',
                                  paddingTop: '16px',
                                }}
                              >
                                <div
                                  className="lt-gifbox"
                                  style={{
                                    position: 'relative',
                                    width: '100%',
                                    aspectRatio: '16 / 9',
                                    overflow: 'hidden',
                                    background: 'var(--background-static-dark-raised)',
                                  }}
                                >
                                  <div className={`lt-mont ${s(vv8?.fx)}`}>
                                    <img src={vv8?.s1} alt="" draggable="false" className="lt-m1" />
                                    <img src={vv8?.s2} alt="" draggable="false" className="lt-m2" />
                                    <img src={vv8?.s3} alt="" draggable="false" className="lt-m3" />
                                    <span className="lt-fxl" aria-hidden="true" />
                                  </div>
                                </div>
                                <h3
                                  style={{
                                    margin: '0',
                                    fontFamily: 'var(--font-heading)',
                                    fontWeight: '500',
                                    fontSize: 'var(--text-heading-2-font-size)',
                                    lineHeight: 'var(--text-heading-2-line-height)',
                                    color: 'var(--content-base-enable)',
                                    textWrap: 'pretty',
                                  }}
                                >
                                  {t(vv8?.vtitle)}
                                </h3>
                                <div
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    gap: '8px',
                                  }}
                                >
                                  <span
                                    style={{
                                      fontFamily: 'var(--font-sans)',
                                      fontSize: 'var(--text-xs-font-size)',
                                      lineHeight: 'var(--text-xs-line-height)',
                                      color: 'var(--content-tertiary-enable)',
                                    }}
                                  >
                                    {t(vv8?.rt)} min. de lecture
                                  </span>
                                  <DS.CardActions show={v.cardShow} />
                                </div>
                              </div>
                            </Fragment>
                          ))}
                          <DS.Section variant="mostReadRail" />
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <DS.Title label="Monde" linkLabel="Voir plus" showLink={v.yes} />
                            {(v.vb?.monde?.leads || []).map((vv9, i9) => (
                              <Fragment key={i9}>
                                <div
                                  className="lt-lead"
                                  data-gif={vv9?.key}
                                  role="link"
                                  tabIndex="0"
                                  onClick={vv9?.read}
                                  aria-label={vv9?.vtitle}
                                  style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '10px',
                                    cursor: 'pointer',
                                    borderBottom: '1px solid var(--border-secondary-enable)',
                                    paddingBottom: '16px',
                                  }}
                                >
                                  <div
                                    className="lt-gifbox"
                                    style={{
                                      position: 'relative',
                                      width: '100%',
                                      aspectRatio: '16 / 9',
                                      overflow: 'hidden',
                                      background: 'var(--background-static-dark-raised)',
                                    }}
                                  >
                                    <div className={`lt-mont ${s(vv9?.fx)}`}>
                                      <img src={vv9?.s1} alt="" draggable="false" className="lt-m1" />
                                      <img src={vv9?.s2} alt="" draggable="false" className="lt-m2" />
                                      <img src={vv9?.s3} alt="" draggable="false" className="lt-m3" />
                                      <span className="lt-fxl" aria-hidden="true" />
                                    </div>
                                  </div>
                                  <h3
                                    style={{
                                      margin: '0',
                                      fontFamily: 'var(--font-heading)',
                                      fontWeight: '500',
                                      fontSize: 'var(--text-heading-2-font-size)',
                                      lineHeight: 'var(--text-heading-2-line-height)',
                                      color: 'var(--content-base-enable)',
                                      textWrap: 'pretty',
                                    }}
                                  >
                                    {t(vv9?.vtitle)}
                                  </h3>
                                  <div
                                    style={{
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'space-between',
                                      gap: '8px',
                                    }}
                                  >
                                    <span
                                      style={{
                                        fontFamily: 'var(--font-sans)',
                                        fontSize: 'var(--text-xs-font-size)',
                                        lineHeight: 'var(--text-xs-line-height)',
                                        color: 'var(--content-tertiary-enable)',
                                      }}
                                    >
                                      {t(vv9?.rt)} min. de lecture
                                    </span>
                                    <DS.CardActions show={v.cardShow} />
                                  </div>
                                </div>
                              </Fragment>
                            ))}
                            <div className="lt-notitle">
                              <DS.Section variant="monde" mobile={v.mob} items={v.vb?.monde?.rest} />
                            </div>
                          </div>
                          {(v.vb?.monde?.list || []).map((vv10, i10) => (
                            <Fragment key={i10}>
                              <div
                                data-gif={vv10?.key}
                                role="link"
                                tabIndex="0"
                                onClick={vv10?.read}
                                aria-label={vv10?.vtitle}
                                style={{
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '10px',
                                  cursor: 'pointer',
                                  borderTop: '1px solid var(--border-secondary-enable)',
                                  paddingTop: '16px',
                                }}
                              >
                                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                                  <div
                                    style={{
                                      flex: '1',
                                      minWidth: '0',
                                      display: 'flex',
                                      flexDirection: 'column',
                                      gap: '8px',
                                    }}
                                  >
                                    <h3
                                      style={{
                                        margin: '0',
                                        fontFamily: 'var(--font-heading)',
                                        fontWeight: '500',
                                        fontSize: 'var(--text-heading-4-font-size)',
                                        lineHeight: 'var(--text-heading-4-line-height)',
                                        color: 'var(--content-base-enable)',
                                        textWrap: 'pretty',
                                      }}
                                    >
                                      {t(vv10?.vtitle)}
                                    </h3>
                                  </div>
                                  <div
                                    className="lt-gifbox"
                                    style={{
                                      position: 'relative',
                                      flex: 'none',
                                      width: '122px',
                                      aspectRatio: '16 / 9',
                                      overflow: 'hidden',
                                      background: 'var(--background-static-dark-raised)',
                                    }}
                                  >
                                    <div className={`lt-mont ${s(vv10?.fx)}`}>
                                      <img src={vv10?.s1} alt="" draggable="false" className="lt-m1" />
                                      <img src={vv10?.s2} alt="" draggable="false" className="lt-m2" />
                                      <img src={vv10?.s3} alt="" draggable="false" className="lt-m3" />
                                      <span className="lt-fxl" aria-hidden="true" />
                                    </div>
                                  </div>
                                </div>
                                <div
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    gap: '8px',
                                  }}
                                >
                                  <span
                                    style={{
                                      fontFamily: 'var(--font-sans)',
                                      fontSize: 'var(--text-xs-font-size)',
                                      lineHeight: 'var(--text-xs-line-height)',
                                      color: 'var(--content-tertiary-enable)',
                                    }}
                                  >
                                    {t(vv10?.rt)} min. de lecture
                                  </span>
                                  <DS.CardActions show={v.cardShow} />
                                </div>
                              </div>
                            </Fragment>
                          ))}
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <DS.Title label="Suisse" linkLabel="Voir plus" showLink={v.yes} />
                            {(v.vb?.suisse?.leads || []).map((vv11, i11) => (
                              <Fragment key={i11}>
                                <div
                                  className="lt-lead"
                                  data-gif={vv11?.key}
                                  role="link"
                                  tabIndex="0"
                                  onClick={vv11?.read}
                                  aria-label={vv11?.vtitle}
                                  style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '10px',
                                    cursor: 'pointer',
                                    borderBottom: '1px solid var(--border-secondary-enable)',
                                    paddingBottom: '16px',
                                  }}
                                >
                                  <div
                                    className="lt-gifbox"
                                    style={{
                                      position: 'relative',
                                      width: '100%',
                                      aspectRatio: '16 / 9',
                                      overflow: 'hidden',
                                      background: 'var(--background-static-dark-raised)',
                                    }}
                                  >
                                    <div className={`lt-mont ${s(vv11?.fx)}`}>
                                      <img src={vv11?.s1} alt="" draggable="false" className="lt-m1" />
                                      <img src={vv11?.s2} alt="" draggable="false" className="lt-m2" />
                                      <img src={vv11?.s3} alt="" draggable="false" className="lt-m3" />
                                      <span className="lt-fxl" aria-hidden="true" />
                                    </div>
                                  </div>
                                  <h3
                                    style={{
                                      margin: '0',
                                      fontFamily: 'var(--font-heading)',
                                      fontWeight: '500',
                                      fontSize: 'var(--text-heading-2-font-size)',
                                      lineHeight: 'var(--text-heading-2-line-height)',
                                      color: 'var(--content-base-enable)',
                                      textWrap: 'pretty',
                                    }}
                                  >
                                    {t(vv11?.vtitle)}
                                  </h3>
                                  <div
                                    style={{
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'space-between',
                                      gap: '8px',
                                    }}
                                  >
                                    <span
                                      style={{
                                        fontFamily: 'var(--font-sans)',
                                        fontSize: 'var(--text-xs-font-size)',
                                        lineHeight: 'var(--text-xs-line-height)',
                                        color: 'var(--content-tertiary-enable)',
                                      }}
                                    >
                                      {t(vv11?.rt)} min. de lecture
                                    </span>
                                    <DS.CardActions show={v.cardShow} />
                                  </div>
                                </div>
                              </Fragment>
                            ))}
                            <div className="lt-notitle">
                              <DS.Section variant="suisse" mobile={v.mob} items={v.vb?.suisse?.rest} />
                            </div>
                          </div>
                          {(v.vb?.suisse?.list || []).map((vv12, i12) => (
                            <Fragment key={i12}>
                              <div
                                data-gif={vv12?.key}
                                role="link"
                                tabIndex="0"
                                onClick={vv12?.read}
                                aria-label={vv12?.vtitle}
                                style={{
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '10px',
                                  cursor: 'pointer',
                                  borderTop: '1px solid var(--border-secondary-enable)',
                                  paddingTop: '16px',
                                }}
                              >
                                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                                  <div
                                    style={{
                                      flex: '1',
                                      minWidth: '0',
                                      display: 'flex',
                                      flexDirection: 'column',
                                      gap: '8px',
                                    }}
                                  >
                                    <h3
                                      style={{
                                        margin: '0',
                                        fontFamily: 'var(--font-heading)',
                                        fontWeight: '500',
                                        fontSize: 'var(--text-heading-4-font-size)',
                                        lineHeight: 'var(--text-heading-4-line-height)',
                                        color: 'var(--content-base-enable)',
                                        textWrap: 'pretty',
                                      }}
                                    >
                                      {t(vv12?.vtitle)}
                                    </h3>
                                  </div>
                                  <div
                                    className="lt-gifbox"
                                    style={{
                                      position: 'relative',
                                      flex: 'none',
                                      width: '122px',
                                      aspectRatio: '16 / 9',
                                      overflow: 'hidden',
                                      background: 'var(--background-static-dark-raised)',
                                    }}
                                  >
                                    <div className={`lt-mont ${s(vv12?.fx)}`}>
                                      <img src={vv12?.s1} alt="" draggable="false" className="lt-m1" />
                                      <img src={vv12?.s2} alt="" draggable="false" className="lt-m2" />
                                      <img src={vv12?.s3} alt="" draggable="false" className="lt-m3" />
                                      <span className="lt-fxl" aria-hidden="true" />
                                    </div>
                                  </div>
                                </div>
                                <div
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    gap: '8px',
                                  }}
                                >
                                  <span
                                    style={{
                                      fontFamily: 'var(--font-sans)',
                                      fontSize: 'var(--text-xs-font-size)',
                                      lineHeight: 'var(--text-xs-line-height)',
                                      color: 'var(--content-tertiary-enable)',
                                    }}
                                  >
                                    {t(vv12?.rt)} min. de lecture
                                  </span>
                                  <DS.CardActions show={v.cardShow} />
                                </div>
                              </div>
                            </Fragment>
                          ))}
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <DS.Title label="Économie" linkLabel="Voir plus" showLink={v.yes} />
                            {(v.vb?.economie?.leads || []).map((vv13, i13) => (
                              <Fragment key={i13}>
                                <div
                                  className="lt-lead"
                                  data-gif={vv13?.key}
                                  role="link"
                                  tabIndex="0"
                                  onClick={vv13?.read}
                                  aria-label={vv13?.vtitle}
                                  style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '10px',
                                    cursor: 'pointer',
                                    borderBottom: '1px solid var(--border-secondary-enable)',
                                    paddingBottom: '16px',
                                  }}
                                >
                                  <div
                                    className="lt-gifbox"
                                    style={{
                                      position: 'relative',
                                      width: '100%',
                                      aspectRatio: '16 / 9',
                                      overflow: 'hidden',
                                      background: 'var(--background-static-dark-raised)',
                                    }}
                                  >
                                    <div className={`lt-mont ${s(vv13?.fx)}`}>
                                      <img src={vv13?.s1} alt="" draggable="false" className="lt-m1" />
                                      <img src={vv13?.s2} alt="" draggable="false" className="lt-m2" />
                                      <img src={vv13?.s3} alt="" draggable="false" className="lt-m3" />
                                      <span className="lt-fxl" aria-hidden="true" />
                                    </div>
                                  </div>
                                  <h3
                                    style={{
                                      margin: '0',
                                      fontFamily: 'var(--font-heading)',
                                      fontWeight: '500',
                                      fontSize: 'var(--text-heading-2-font-size)',
                                      lineHeight: 'var(--text-heading-2-line-height)',
                                      color: 'var(--content-base-enable)',
                                      textWrap: 'pretty',
                                    }}
                                  >
                                    {t(vv13?.vtitle)}
                                  </h3>
                                  <div
                                    style={{
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'space-between',
                                      gap: '8px',
                                    }}
                                  >
                                    <span
                                      style={{
                                        fontFamily: 'var(--font-sans)',
                                        fontSize: 'var(--text-xs-font-size)',
                                        lineHeight: 'var(--text-xs-line-height)',
                                        color: 'var(--content-tertiary-enable)',
                                      }}
                                    >
                                      {t(vv13?.rt)} min. de lecture
                                    </span>
                                    <DS.CardActions show={v.cardShow} />
                                  </div>
                                </div>
                              </Fragment>
                            ))}
                            <div className="lt-notitle">
                              <DS.Section variant="economie" mobile={v.mob} items={v.vb?.economie?.rest} />
                            </div>
                          </div>
                          {(v.vb?.economie?.list || []).map((vv14, i14) => (
                            <Fragment key={i14}>
                              <div
                                data-gif={vv14?.key}
                                role="link"
                                tabIndex="0"
                                onClick={vv14?.read}
                                aria-label={vv14?.vtitle}
                                style={{
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '10px',
                                  cursor: 'pointer',
                                  borderTop: '1px solid var(--border-secondary-enable)',
                                  paddingTop: '16px',
                                }}
                              >
                                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                                  <div
                                    style={{
                                      flex: '1',
                                      minWidth: '0',
                                      display: 'flex',
                                      flexDirection: 'column',
                                      gap: '8px',
                                    }}
                                  >
                                    <h3
                                      style={{
                                        margin: '0',
                                        fontFamily: 'var(--font-heading)',
                                        fontWeight: '500',
                                        fontSize: 'var(--text-heading-4-font-size)',
                                        lineHeight: 'var(--text-heading-4-line-height)',
                                        color: 'var(--content-base-enable)',
                                        textWrap: 'pretty',
                                      }}
                                    >
                                      {t(vv14?.vtitle)}
                                    </h3>
                                  </div>
                                  <div
                                    className="lt-gifbox"
                                    style={{
                                      position: 'relative',
                                      flex: 'none',
                                      width: '122px',
                                      aspectRatio: '16 / 9',
                                      overflow: 'hidden',
                                      background: 'var(--background-static-dark-raised)',
                                    }}
                                  >
                                    <div className={`lt-mont ${s(vv14?.fx)}`}>
                                      <img src={vv14?.s1} alt="" draggable="false" className="lt-m1" />
                                      <img src={vv14?.s2} alt="" draggable="false" className="lt-m2" />
                                      <img src={vv14?.s3} alt="" draggable="false" className="lt-m3" />
                                      <span className="lt-fxl" aria-hidden="true" />
                                    </div>
                                  </div>
                                </div>
                                <div
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    gap: '8px',
                                  }}
                                >
                                  <span
                                    style={{
                                      fontFamily: 'var(--font-sans)',
                                      fontSize: 'var(--text-xs-font-size)',
                                      lineHeight: 'var(--text-xs-line-height)',
                                      color: 'var(--content-tertiary-enable)',
                                    }}
                                  >
                                    {t(vv14?.rt)} min. de lecture
                                  </span>
                                  <DS.CardActions show={v.cardShow} />
                                </div>
                              </div>
                            </Fragment>
                          ))}
                          <DS.Section variant="chappatte" mobile={v.mob} />
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <DS.Title label="Sciences" linkLabel="Voir plus" showLink={v.yes} />
                            {(v.vb?.sciences?.leads || []).map((vv15, i15) => (
                              <Fragment key={i15}>
                                <div
                                  className="lt-lead"
                                  data-gif={vv15?.key}
                                  role="link"
                                  tabIndex="0"
                                  onClick={vv15?.read}
                                  aria-label={vv15?.vtitle}
                                  style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '10px',
                                    cursor: 'pointer',
                                    borderBottom: '1px solid var(--border-secondary-enable)',
                                    paddingBottom: '16px',
                                  }}
                                >
                                  <div
                                    className="lt-gifbox"
                                    style={{
                                      position: 'relative',
                                      width: '100%',
                                      aspectRatio: '16 / 9',
                                      overflow: 'hidden',
                                      background: 'var(--background-static-dark-raised)',
                                    }}
                                  >
                                    <div className={`lt-mont ${s(vv15?.fx)}`}>
                                      <img src={vv15?.s1} alt="" draggable="false" className="lt-m1" />
                                      <img src={vv15?.s2} alt="" draggable="false" className="lt-m2" />
                                      <img src={vv15?.s3} alt="" draggable="false" className="lt-m3" />
                                      <span className="lt-fxl" aria-hidden="true" />
                                    </div>
                                  </div>
                                  <h3
                                    style={{
                                      margin: '0',
                                      fontFamily: 'var(--font-heading)',
                                      fontWeight: '500',
                                      fontSize: 'var(--text-heading-2-font-size)',
                                      lineHeight: 'var(--text-heading-2-line-height)',
                                      color: 'var(--content-base-enable)',
                                      textWrap: 'pretty',
                                    }}
                                  >
                                    {t(vv15?.vtitle)}
                                  </h3>
                                  <div
                                    style={{
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'space-between',
                                      gap: '8px',
                                    }}
                                  >
                                    <span
                                      style={{
                                        fontFamily: 'var(--font-sans)',
                                        fontSize: 'var(--text-xs-font-size)',
                                        lineHeight: 'var(--text-xs-line-height)',
                                        color: 'var(--content-tertiary-enable)',
                                      }}
                                    >
                                      {t(vv15?.rt)} min. de lecture
                                    </span>
                                    <DS.CardActions show={v.cardShow} />
                                  </div>
                                </div>
                              </Fragment>
                            ))}
                            <div className="lt-notitle">
                              <DS.Section variant="sciences" mobile={v.mob} items={v.vb?.sciences?.rest} />
                            </div>
                          </div>
                          {(v.vb?.sciences?.list || []).map((vv16, i16) => (
                            <Fragment key={i16}>
                              <div
                                data-gif={vv16?.key}
                                role="link"
                                tabIndex="0"
                                onClick={vv16?.read}
                                aria-label={vv16?.vtitle}
                                style={{
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '10px',
                                  cursor: 'pointer',
                                  borderTop: '1px solid var(--border-secondary-enable)',
                                  paddingTop: '16px',
                                }}
                              >
                                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                                  <div
                                    style={{
                                      flex: '1',
                                      minWidth: '0',
                                      display: 'flex',
                                      flexDirection: 'column',
                                      gap: '8px',
                                    }}
                                  >
                                    <h3
                                      style={{
                                        margin: '0',
                                        fontFamily: 'var(--font-heading)',
                                        fontWeight: '500',
                                        fontSize: 'var(--text-heading-4-font-size)',
                                        lineHeight: 'var(--text-heading-4-line-height)',
                                        color: 'var(--content-base-enable)',
                                        textWrap: 'pretty',
                                      }}
                                    >
                                      {t(vv16?.vtitle)}
                                    </h3>
                                  </div>
                                  <div
                                    className="lt-gifbox"
                                    style={{
                                      position: 'relative',
                                      flex: 'none',
                                      width: '122px',
                                      aspectRatio: '16 / 9',
                                      overflow: 'hidden',
                                      background: 'var(--background-static-dark-raised)',
                                    }}
                                  >
                                    <div className={`lt-mont ${s(vv16?.fx)}`}>
                                      <img src={vv16?.s1} alt="" draggable="false" className="lt-m1" />
                                      <img src={vv16?.s2} alt="" draggable="false" className="lt-m2" />
                                      <img src={vv16?.s3} alt="" draggable="false" className="lt-m3" />
                                      <span className="lt-fxl" aria-hidden="true" />
                                    </div>
                                  </div>
                                </div>
                                <div
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    gap: '8px',
                                  }}
                                >
                                  <span
                                    style={{
                                      fontFamily: 'var(--font-sans)',
                                      fontSize: 'var(--text-xs-font-size)',
                                      lineHeight: 'var(--text-xs-line-height)',
                                      color: 'var(--content-tertiary-enable)',
                                    }}
                                  >
                                    {t(vv16?.rt)} min. de lecture
                                  </span>
                                  <DS.CardActions show={v.cardShow} />
                                </div>
                              </div>
                            </Fragment>
                          ))}
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <DS.Title label="Culture" linkLabel="Voir plus" showLink={v.yes} />
                            {(v.vb?.culture?.leads || []).map((vv17, i17) => (
                              <Fragment key={i17}>
                                <div
                                  className="lt-lead"
                                  data-gif={vv17?.key}
                                  role="link"
                                  tabIndex="0"
                                  onClick={vv17?.read}
                                  aria-label={vv17?.vtitle}
                                  style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '10px',
                                    cursor: 'pointer',
                                    borderBottom: '1px solid var(--border-secondary-enable)',
                                    paddingBottom: '16px',
                                  }}
                                >
                                  <div
                                    className="lt-gifbox"
                                    style={{
                                      position: 'relative',
                                      width: '100%',
                                      aspectRatio: '16 / 9',
                                      overflow: 'hidden',
                                      background: 'var(--background-static-dark-raised)',
                                    }}
                                  >
                                    <div className={`lt-mont ${s(vv17?.fx)}`}>
                                      <img src={vv17?.s1} alt="" draggable="false" className="lt-m1" />
                                      <img src={vv17?.s2} alt="" draggable="false" className="lt-m2" />
                                      <img src={vv17?.s3} alt="" draggable="false" className="lt-m3" />
                                      <span className="lt-fxl" aria-hidden="true" />
                                    </div>
                                  </div>
                                  <h3
                                    style={{
                                      margin: '0',
                                      fontFamily: 'var(--font-heading)',
                                      fontWeight: '500',
                                      fontSize: 'var(--text-heading-2-font-size)',
                                      lineHeight: 'var(--text-heading-2-line-height)',
                                      color: 'var(--content-base-enable)',
                                      textWrap: 'pretty',
                                    }}
                                  >
                                    {t(vv17?.vtitle)}
                                  </h3>
                                  <div
                                    style={{
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'space-between',
                                      gap: '8px',
                                    }}
                                  >
                                    <span
                                      style={{
                                        fontFamily: 'var(--font-sans)',
                                        fontSize: 'var(--text-xs-font-size)',
                                        lineHeight: 'var(--text-xs-line-height)',
                                        color: 'var(--content-tertiary-enable)',
                                      }}
                                    >
                                      {t(vv17?.rt)} min. de lecture
                                    </span>
                                    <DS.CardActions show={v.cardShow} />
                                  </div>
                                </div>
                              </Fragment>
                            ))}
                            <div className="lt-notitle">
                              <DS.Section variant="culture" mobile={v.mob} items={v.vb?.culture?.rest} />
                            </div>
                          </div>
                          {(v.vb?.culture?.list || []).map((vv18, i18) => (
                            <Fragment key={i18}>
                              <div
                                data-gif={vv18?.key}
                                role="link"
                                tabIndex="0"
                                onClick={vv18?.read}
                                aria-label={vv18?.vtitle}
                                style={{
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '10px',
                                  cursor: 'pointer',
                                  borderTop: '1px solid var(--border-secondary-enable)',
                                  paddingTop: '16px',
                                }}
                              >
                                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                                  <div
                                    style={{
                                      flex: '1',
                                      minWidth: '0',
                                      display: 'flex',
                                      flexDirection: 'column',
                                      gap: '8px',
                                    }}
                                  >
                                    <h3
                                      style={{
                                        margin: '0',
                                        fontFamily: 'var(--font-heading)',
                                        fontWeight: '500',
                                        fontSize: 'var(--text-heading-4-font-size)',
                                        lineHeight: 'var(--text-heading-4-line-height)',
                                        color: 'var(--content-base-enable)',
                                        textWrap: 'pretty',
                                      }}
                                    >
                                      {t(vv18?.vtitle)}
                                    </h3>
                                  </div>
                                  <div
                                    className="lt-gifbox"
                                    style={{
                                      position: 'relative',
                                      flex: 'none',
                                      width: '122px',
                                      aspectRatio: '16 / 9',
                                      overflow: 'hidden',
                                      background: 'var(--background-static-dark-raised)',
                                    }}
                                  >
                                    <div className={`lt-mont ${s(vv18?.fx)}`}>
                                      <img src={vv18?.s1} alt="" draggable="false" className="lt-m1" />
                                      <img src={vv18?.s2} alt="" draggable="false" className="lt-m2" />
                                      <img src={vv18?.s3} alt="" draggable="false" className="lt-m3" />
                                      <span className="lt-fxl" aria-hidden="true" />
                                    </div>
                                  </div>
                                </div>
                                <div
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    gap: '8px',
                                  }}
                                >
                                  <span
                                    style={{
                                      fontFamily: 'var(--font-sans)',
                                      fontSize: 'var(--text-xs-font-size)',
                                      lineHeight: 'var(--text-xs-line-height)',
                                      color: 'var(--content-tertiary-enable)',
                                    }}
                                  >
                                    {t(vv18?.rt)} min. de lecture
                                  </span>
                                  <DS.CardActions show={v.cardShow} />
                                </div>
                              </div>
                            </Fragment>
                          ))}
                          <DS.Section variant="podcastsRail" />
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <DS.Title label="Sport" linkLabel="Voir plus" showLink={v.yes} />
                            {(v.vb?.sport?.leads || []).map((vv19, i19) => (
                              <Fragment key={i19}>
                                <div
                                  className="lt-lead"
                                  data-gif={vv19?.key}
                                  role="link"
                                  tabIndex="0"
                                  onClick={vv19?.read}
                                  aria-label={vv19?.vtitle}
                                  style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '10px',
                                    cursor: 'pointer',
                                    borderBottom: '1px solid var(--border-secondary-enable)',
                                    paddingBottom: '16px',
                                  }}
                                >
                                  <div
                                    className="lt-gifbox"
                                    style={{
                                      position: 'relative',
                                      width: '100%',
                                      aspectRatio: '16 / 9',
                                      overflow: 'hidden',
                                      background: 'var(--background-static-dark-raised)',
                                    }}
                                  >
                                    <div className={`lt-mont ${s(vv19?.fx)}`}>
                                      <img src={vv19?.s1} alt="" draggable="false" className="lt-m1" />
                                      <img src={vv19?.s2} alt="" draggable="false" className="lt-m2" />
                                      <img src={vv19?.s3} alt="" draggable="false" className="lt-m3" />
                                      <span className="lt-fxl" aria-hidden="true" />
                                    </div>
                                  </div>
                                  <h3
                                    style={{
                                      margin: '0',
                                      fontFamily: 'var(--font-heading)',
                                      fontWeight: '500',
                                      fontSize: 'var(--text-heading-2-font-size)',
                                      lineHeight: 'var(--text-heading-2-line-height)',
                                      color: 'var(--content-base-enable)',
                                      textWrap: 'pretty',
                                    }}
                                  >
                                    {t(vv19?.vtitle)}
                                  </h3>
                                  <div
                                    style={{
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'space-between',
                                      gap: '8px',
                                    }}
                                  >
                                    <span
                                      style={{
                                        fontFamily: 'var(--font-sans)',
                                        fontSize: 'var(--text-xs-font-size)',
                                        lineHeight: 'var(--text-xs-line-height)',
                                        color: 'var(--content-tertiary-enable)',
                                      }}
                                    >
                                      {t(vv19?.rt)} min. de lecture
                                    </span>
                                    <DS.CardActions show={v.cardShow} />
                                  </div>
                                </div>
                              </Fragment>
                            ))}
                            <div className="lt-notitle">
                              <DS.Section variant="sport" mobile={v.mob} items={v.vb?.sport?.rest} />
                            </div>
                          </div>
                          {(v.vb?.sport?.list || []).map((vv20, i20) => (
                            <Fragment key={i20}>
                              <div
                                data-gif={vv20?.key}
                                role="link"
                                tabIndex="0"
                                onClick={vv20?.read}
                                aria-label={vv20?.vtitle}
                                style={{
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '10px',
                                  cursor: 'pointer',
                                  borderTop: '1px solid var(--border-secondary-enable)',
                                  paddingTop: '16px',
                                }}
                              >
                                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                                  <div
                                    style={{
                                      flex: '1',
                                      minWidth: '0',
                                      display: 'flex',
                                      flexDirection: 'column',
                                      gap: '8px',
                                    }}
                                  >
                                    <h3
                                      style={{
                                        margin: '0',
                                        fontFamily: 'var(--font-heading)',
                                        fontWeight: '500',
                                        fontSize: 'var(--text-heading-4-font-size)',
                                        lineHeight: 'var(--text-heading-4-line-height)',
                                        color: 'var(--content-base-enable)',
                                        textWrap: 'pretty',
                                      }}
                                    >
                                      {t(vv20?.vtitle)}
                                    </h3>
                                  </div>
                                  <div
                                    className="lt-gifbox"
                                    style={{
                                      position: 'relative',
                                      flex: 'none',
                                      width: '122px',
                                      aspectRatio: '16 / 9',
                                      overflow: 'hidden',
                                      background: 'var(--background-static-dark-raised)',
                                    }}
                                  >
                                    <div className={`lt-mont ${s(vv20?.fx)}`}>
                                      <img src={vv20?.s1} alt="" draggable="false" className="lt-m1" />
                                      <img src={vv20?.s2} alt="" draggable="false" className="lt-m2" />
                                      <img src={vv20?.s3} alt="" draggable="false" className="lt-m3" />
                                      <span className="lt-fxl" aria-hidden="true" />
                                    </div>
                                  </div>
                                </div>
                                <div
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    gap: '8px',
                                  }}
                                >
                                  <span
                                    style={{
                                      fontFamily: 'var(--font-sans)',
                                      fontSize: 'var(--text-xs-font-size)',
                                      lineHeight: 'var(--text-xs-line-height)',
                                      color: 'var(--content-tertiary-enable)',
                                    }}
                                  >
                                    {t(vv20?.rt)} min. de lecture
                                  </span>
                                  <DS.CardActions show={v.cardShow} />
                                </div>
                              </div>
                            </Fragment>
                          ))}
                          {(v.ovs || []).map((o21, i21) => (
                            <Fragment key={i21}>
                              <div
                                style={{
                                  position: 'absolute',
                                  zIndex: '2',
                                  left: `${s(o21?.x)}px`,
                                  top: `${s(o21?.y)}px`,
                                  width: `${s(o21?.w)}px`,
                                  height: `${s(o21?.h)}px`,
                                  overflow: 'hidden',
                                  borderRadius: '2px',
                                  background: `${s(o21?.bg)}`,
                                  pointerEvents: `${s(o21?.pe)}`,
                                }}
                              >
                                {o21?.full ? (
                                  <>
                                    <div
                                      style={{
                                        position: 'absolute',
                                        inset: '0',
                                        transform: `${s(o21?.shot)}`,
                                        transformOrigin: `${s(o21?.origin)}`,
                                      }}
                                    >
                                      <div className={o21?.drift} style={{ position: 'absolute', inset: '0' }}>
                                        <img
                                          data-ov="1"
                                          src={o21?.img}
                                          alt=""
                                          style={{
                                            position: 'absolute',
                                            inset: '0',
                                            width: '100%',
                                            height: '100%',
                                            objectFit: 'cover',
                                            filter: `${s(o21?.grade)}`,
                                          }}
                                        />
                                      </div>
                                    </div>
                                    {o21?.playing ? (
                                      <>
                                        <div
                                          aria-hidden="true"
                                          className={o21?.cut}
                                          style={{
                                            position: 'absolute',
                                            inset: '0',
                                            background: 'var(--content-static-light)',
                                            pointerEvents: 'none',
                                          }}
                                        />
                                      </>
                                    ) : null}
                                    <div
                                      aria-hidden="true"
                                      style={{
                                        position: 'absolute',
                                        inset: '0',
                                        background:
                                          'linear-gradient(180deg, transparent 45%, color-mix(in srgb, var(--background-static-dark-raised) 90%, transparent) 100%)',
                                      }}
                                    />
                                    <button
                                      onClick={o21?.open}
                                      aria-label={o21?.aria}
                                      style={{
                                        position: 'absolute',
                                        inset: '0',
                                        border: '0',
                                        background: 'transparent',
                                        cursor: 'pointer',
                                      }}
                                    />
                                  </>
                                ) : null}
                                {o21?.vert ? (
                                  <>
                                    <div
                                      data-hvmedia="1"
                                      aria-hidden="true"
                                      style={{
                                        position: 'absolute',
                                        inset: '0',
                                        pointerEvents: 'none',
                                        overflow: 'hidden',
                                        borderRadius: '4px',
                                        background: 'var(--background-static-dark-raised)',
                                      }}
                                    >
                                      <img
                                        src={o21?.vposter}
                                        alt=""
                                        draggable="false"
                                        style={{
                                          position: 'absolute',
                                          inset: '0',
                                          width: '100%',
                                          height: '100%',
                                          objectFit: 'cover',
                                        }}
                                      />
                                      <video
                                        data-hv="top"
                                        src={o21?.vclip}
                                        muted
                                        loop
                                        playsInline
                                        preload="metadata"
                                        style={{
                                          position: 'absolute',
                                          inset: '0',
                                          width: '100%',
                                          height: '100%',
                                          objectFit: 'cover',
                                          pointerEvents: 'none',
                                        }}
                                      />
                                      <div
                                        aria-hidden="true"
                                        style={{
                                          position: 'absolute',
                                          inset: '0',
                                          background:
                                            'linear-gradient(180deg, transparent 40%, color-mix(in srgb, var(--background-static-dark-raised) 90%, transparent) 100%)',
                                          pointerEvents: 'none',
                                        }}
                                      />
                                      {o21?.showDur ? (
                                        <>
                                          <span
                                            style={{
                                              position: 'absolute',
                                              left: '10px',
                                              top: '10px',
                                              height: '24px',
                                              padding: '0 8px 0 4px',
                                              borderRadius: '9999px',
                                              background: 'var(--background-scrim)',
                                              color: 'var(--content-static-light)',
                                              fontSize: 'var(--text-xs-font-size)',
                                              fontWeight: '600',
                                              display: 'flex',
                                              alignItems: 'center',
                                              gap: '2px',
                                            }}
                                          >
                                            <DS.Glyph name="Play" size="16" />
                                            {t(o21?.dur)}
                                          </span>
                                        </>
                                      ) : null}
                                      <div
                                        style={{
                                          position: 'absolute',
                                          left: '14px',
                                          right: '14px',
                                          bottom: '22px',
                                          display: 'flex',
                                          flexDirection: 'column',
                                          gap: '8px',
                                          color: 'var(--content-static-light)',
                                          pointerEvents: 'none',
                                        }}
                                      >
                                        <span
                                          style={{
                                            alignSelf: 'center',
                                            textAlign: 'center',
                                            padding: '3px 8px',
                                            borderRadius: '4px',
                                            background: 'var(--background-scrim)',
                                            fontSize: 'var(--text-sm-font-size)',
                                            lineHeight: 'var(--text-sm-line-height)',
                                            fontWeight: '500',
                                          }}
                                        >
                                          {t(o21?.vsub)}
                                        </span>
                                        <span
                                          style={{
                                            fontSize: 'var(--text-xs-font-size)',
                                            lineHeight: 'var(--text-xs-line-height)',
                                            fontWeight: '600',
                                            letterSpacing: '.04em',
                                          }}
                                        >
                                          {t(o21?.vrub)}
                                        </span>
                                        <span
                                          style={{
                                            fontFamily: 'var(--font-heading)',
                                            fontSize: 'var(--text-lg-font-size)',
                                            lineHeight: 'var(--text-lg-line-height)',
                                            fontWeight: '500',
                                            textWrap: 'pretty',
                                          }}
                                        >
                                          {t(o21?.vtitle)}
                                        </span>
                                      </div>
                                      <button
                                        type="button"
                                        data-hvmute="1"
                                        aria-label="Activer le son"
                                        style={{
                                          position: 'absolute',
                                          zIndex: '3',
                                          right: '6px',
                                          top: '6px',
                                          width: '44px',
                                          height: '44px',
                                          padding: '0',
                                          border: '0',
                                          borderRadius: '9999px',
                                          background: 'transparent',
                                          color: 'var(--content-static-light)',
                                          display: 'flex',
                                          alignItems: 'center',
                                          justifyContent: 'center',
                                          cursor: 'pointer',
                                          pointerEvents: 'auto',
                                        }}
                                      >
                                        <span
                                          style={{
                                            width: '32px',
                                            height: '32px',
                                            borderRadius: '9999px',
                                            background: 'var(--background-scrim)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                          }}
                                        >
                                          <span className="hvm-off" style={{ display: 'flex' }}>
                                            <DS.Glyph name="Mute" size="18" />
                                          </span>
                                          <span className="hvm-on" style={{ display: 'flex' }}>
                                            <DS.Glyph name="Volume" size="18" />
                                          </span>
                                        </span>
                                      </button>
                                      <div
                                        data-hvprog="1"
                                        data-scrub="1"
                                        role="slider"
                                        aria-label="Progression de la vidéo"
                                        style={{
                                          position: 'absolute',
                                          zIndex: '4',
                                          left: '0',
                                          right: '0',
                                          bottom: '0',
                                          height: '32px',
                                          display: 'flex',
                                          alignItems: 'flex-end',
                                          opacity: '0',
                                          transition: 'opacity .2s',
                                          pointerEvents: 'auto',
                                        }}
                                      >
                                        <div
                                          className="lt-trk"
                                          style={{
                                            width: '100%',
                                            background:
                                              'color-mix(in srgb, var(--content-static-light) 30%, transparent)',
                                          }}
                                        >
                                          <div
                                            data-fill="1"
                                            style={{
                                              height: '100%',
                                              width: '0%',
                                              background: 'var(--content-static-light)',
                                              transition: 'width .4s linear',
                                            }}
                                          />
                                        </div>
                                      </div>
                                    </div>
                                  </>
                                ) : null}
                                {o21?.topCard ? (
                                  <>
                                    <div
                                      onClick={o21?.open}
                                      className={`lt-topvc ${s(o21?.vcCls)}`}
                                      style={{ position: 'absolute', inset: '0', cursor: 'pointer' }}
                                    >
                                      <DS.VideoCard title={o21?.vtitle} duration={o21?.dur} still={o21?.vstill} />
                                      {o21?.preview ? (
                                        <>
                                          <div
                                            data-theme="dark"
                                            style={{
                                              position: 'absolute',
                                              left: '18px',
                                              bottom: '19px',
                                              zIndex: '3',
                                              display: 'flex',
                                            }}
                                          >
                                            <DS.Button variant="secondary" size="sm" onClick={o21?.open}>
                                              Lire l’article
                                            </DS.Button>
                                          </div>
                                        </>
                                      ) : null}
                                    </div>
                                  </>
                                ) : null}
                                {o21?.playing ? (
                                  <>
                                    <span
                                      aria-hidden="true"
                                      style={{
                                        position: 'absolute',
                                        zIndex: '2',
                                        right: `${s(o21?.eqR)}px`,
                                        top: `${s(o21?.eqT)}px`,
                                        height: '14px',
                                        display: 'flex',
                                        alignItems: 'flex-end',
                                        gap: '2px',
                                        color: 'var(--content-static-light)',
                                        pointerEvents: 'none',
                                        filter:
                                          'drop-shadow(0 1px 2px color-mix(in srgb, var(--background-static-dark-raised) 60%, transparent))',
                                      }}
                                    >
                                      <span className="lt-eq" />
                                      <span className="lt-eq" style={{ animationDelay: '.2s' }} />
                                      <span className="lt-eq" style={{ animationDelay: '.4s' }} />
                                    </span>
                                  </>
                                ) : null}
                                <button
                                  onClick={v.toggleMute}
                                  aria-label={v.muteLabel}
                                  style={{
                                    position: 'absolute',
                                    zIndex: '2',
                                    pointerEvents: 'auto',
                                    right: `${s(o21?.muteR)}px`,
                                    top: `${s(o21?.muteT)}px`,
                                    width: '44px',
                                    height: '44px',
                                    border: '0',
                                    borderRadius: '9999px',
                                    background: 'transparent',
                                    color: 'var(--content-static-light)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer',
                                  }}
                                >
                                  {v.muted ? (
                                    <>
                                      <DS.Glyph name="Mute" size="20" />
                                    </>
                                  ) : null}
                                  {v.unmuted ? (
                                    <>
                                      <DS.Glyph name="Volume" size="20" />
                                    </>
                                  ) : null}
                                </button>
                                {o21?.playing ? (
                                  <>
                                    {o21?.hasSub ? (
                                      <>
                                        <span
                                          style={{
                                            position: 'absolute',
                                            left: '12px',
                                            right: '52px',
                                            bottom: '14px',
                                            textAlign: 'center',
                                            padding: '3px 8px',
                                            borderRadius: '4px',
                                            background: 'var(--background-scrim)',
                                            color: 'var(--content-static-light)',
                                            fontSize: 'var(--text-sm-font-size)',
                                            lineHeight: 'var(--text-sm-line-height)',
                                            fontWeight: '500',
                                            pointerEvents: 'none',
                                          }}
                                        >
                                          {t(o21?.sub)}
                                        </span>
                                      </>
                                    ) : null}
                                  </>
                                ) : null}
                                {o21?.pill ? (
                                  <>
                                    <span
                                      style={{
                                        position: 'absolute',
                                        zIndex: '2',
                                        left: '8px',
                                        bottom: '8px',
                                        height: '28px',
                                        padding: '0 12px 0 6px',
                                        borderRadius: '9999px',
                                        background: 'var(--background-scrim)',
                                        color: 'var(--content-static-light)',
                                        fontSize: 'var(--text-xs-font-size)',
                                        fontWeight: '600',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '4px',
                                        pointerEvents: 'none',
                                      }}
                                    >
                                      <DS.Glyph name="Play" size="16" />
                                      Regarder · {t(o21?.dur)}
                                    </span>
                                  </>
                                ) : null}
                                {o21?.pausedPill ? (
                                  <>
                                    <span
                                      style={{
                                        position: 'absolute',
                                        left: '8px',
                                        bottom: '8px',
                                        height: '28px',
                                        padding: '0 10px 0 6px',
                                        borderRadius: '9999px',
                                        background: 'var(--background-scrim)',
                                        color: 'var(--content-static-light)',
                                        fontSize: 'var(--text-xs-font-size)',
                                        fontWeight: '500',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '2px',
                                        pointerEvents: 'none',
                                      }}
                                    >
                                      <DS.Glyph name="Play" size="16" />
                                      {t(o21?.dur)}
                                    </span>
                                  </>
                                ) : null}
                              </div>
                            </Fragment>
                          ))}
                        </div>
                      </div>
                      <div
                        className="lt-iostab"
                        style={{ position: 'absolute', left: '0', right: '0', bottom: '0', zIndex: '1' }}
                      >
                        {v.notSearching ? (
                          <>
                            <div
                              style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px 16px' }}
                            >
                              <div
                                style={{
                                  position: 'relative',
                                  flex: '1',
                                  display: 'flex',
                                  alignItems: 'center',
                                  height: '62px',
                                  borderRadius: '31px',
                                  padding: '0 6px',
                                  background:
                                    'linear-gradient(color-mix(in srgb, var(--content-static-light) 50%, transparent),color-mix(in srgb, var(--content-static-light) 50%, transparent)),color-mix(in srgb, var(--background-static-dark-raised) 4%, transparent)',
                                  backdropFilter: 'blur(40px) saturate(180%)',
                                  WebkitBackdropFilter: 'blur(40px) saturate(180%)',
                                  boxShadow:
                                    'inset 0 0 0 .5px color-mix(in srgb, var(--content-static-light) 55%, transparent), 0 8px 24px color-mix(in srgb, var(--background-static-dark-raised) 14%, transparent)',
                                }}
                              >
                                <div
                                  aria-hidden="true"
                                  style={{
                                    position: 'absolute',
                                    top: '5px',
                                    height: '52px',
                                    left: `${s(v.pillX)}px`,
                                    width: `${s(v.pillW)}px`,
                                    borderRadius: '26px',
                                    pointerEvents: 'none',
                                    background: 'color-mix(in srgb, var(--content-base-enable) 7%, transparent)',
                                    transition:
                                      'left .42s cubic-bezier(.22,1.5,.36,1), width .42s cubic-bezier(.22,1.5,.36,1)',
                                  }}
                                />
                                {(v.iosTabs || []).map((t22, i22) => (
                                  <Fragment key={i22}>
                                    <button
                                      onClick={t22?.go}
                                      aria-current={t22?.current}
                                      style={{
                                        position: 'relative',
                                        flex: '1',
                                        border: '0',
                                        background: 'transparent',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        gap: '3px',
                                        padding: '0',
                                        color: 'var(--content-base-enable)',
                                        fontFamily: 'var(--font-sans)',
                                      }}
                                    >
                                      <DS.Glyph name={t22?.icon} size="24" />
                                      <span
                                        style={{
                                          fontSize: 'var(--text-xs-font-size)',
                                          lineHeight: '1.1',
                                          fontWeight: `${s(t22?.weight)}`,
                                        }}
                                      >
                                        {t(t22?.label)}
                                      </span>
                                    </button>
                                  </Fragment>
                                ))}
                              </div>
                              <button
                                onClick={v.startSearch}
                                aria-label="Rechercher"
                                style={{
                                  width: '62px',
                                  height: '62px',
                                  borderRadius: '31px',
                                  border: '0',
                                  cursor: 'pointer',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  color: 'var(--content-base-enable)',
                                  flexShrink: '0',
                                  background:
                                    'linear-gradient(color-mix(in srgb, var(--content-static-light) 50%, transparent),color-mix(in srgb, var(--content-static-light) 50%, transparent)),color-mix(in srgb, var(--background-static-dark-raised) 4%, transparent)',
                                  backdropFilter: 'blur(40px) saturate(180%)',
                                  WebkitBackdropFilter: 'blur(40px) saturate(180%)',
                                  boxShadow:
                                    'inset 0 0 0 .5px color-mix(in srgb, var(--content-static-light) 55%, transparent), 0 8px 24px color-mix(in srgb, var(--background-static-dark-raised) 14%, transparent)',
                                }}
                              >
                                <DS.Glyph name="Search" size="24" />
                              </button>
                            </div>
                          </>
                        ) : null}
                        {v.searching ? (
                          <>
                            <div
                              style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px 16px' }}
                            >
                              <button
                                onClick={v.stopSearch}
                                aria-label="À la Une"
                                style={{
                                  width: '62px',
                                  height: '62px',
                                  borderRadius: '31px',
                                  border: '0',
                                  cursor: 'pointer',
                                  flexShrink: '0',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  color: 'var(--content-base-enable)',
                                  background:
                                    'linear-gradient(color-mix(in srgb, var(--content-static-light) 50%, transparent),color-mix(in srgb, var(--content-static-light) 50%, transparent)),color-mix(in srgb, var(--background-static-dark-raised) 4%, transparent)',
                                  backdropFilter: 'blur(40px) saturate(180%)',
                                  WebkitBackdropFilter: 'blur(40px) saturate(180%)',
                                  boxShadow:
                                    'inset 0 0 0 .5px color-mix(in srgb, var(--content-static-light) 55%, transparent), 0 8px 24px color-mix(in srgb, var(--background-static-dark-raised) 14%, transparent)',
                                }}
                              >
                                <DS.Glyph name="Home" size="24" />
                              </button>
                              <div
                                style={{
                                  flex: '1',
                                  height: '62px',
                                  borderRadius: '31px',
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '10px',
                                  padding: '0 22px',
                                  color: 'var(--content-secondary-enable)',
                                  background:
                                    'linear-gradient(color-mix(in srgb, var(--content-static-light) 50%, transparent),color-mix(in srgb, var(--content-static-light) 50%, transparent)),color-mix(in srgb, var(--background-static-dark-raised) 4%, transparent)',
                                  backdropFilter: 'blur(40px) saturate(180%)',
                                  WebkitBackdropFilter: 'blur(40px) saturate(180%)',
                                  boxShadow:
                                    'inset 0 0 0 .5px color-mix(in srgb, var(--content-static-light) 55%, transparent), 0 8px 24px color-mix(in srgb, var(--background-static-dark-raised) 14%, transparent)',
                                }}
                              >
                                <DS.Glyph name="Search" size="21" />
                                <span
                                  style={{
                                    fontSize: 'var(--text-md-font-size)',
                                    color: 'var(--content-secondary-enable)',
                                  }}
                                >
                                  Rechercher un article
                                </span>
                              </div>
                            </div>
                          </>
                        ) : null}
                      </div>
                    </div>
                  </>
                ) : null}
                {v.isArticle ? (
                  <>
                    <div
                      data-artroot="1"
                      className={v.articleAnim}
                      style={{
                        position: 'absolute',
                        inset: '0',
                        zIndex: '45',
                        display: 'flex',
                        flexDirection: 'column',
                        background: 'var(--background-base-enable)',
                      }}
                    >
                      <div
                        style={{
                          flex: '1',
                          minHeight: '0',
                          overflowY: 'auto',
                          scrollbarWidth: 'none',
                          paddingTop: '50px',
                        }}
                      >
                        <div style={{ padding: '20px 20px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                          <h1
                            style={{
                              margin: '0',
                              fontFamily: 'var(--text-heading-1-font-family)',
                              fontSize: 'var(--text-heading-1-font-size)',
                              lineHeight: 'var(--text-heading-1-line-height)',
                              letterSpacing: 'var(--text-heading-1-letter-spacing)',
                              fontWeight: 'var(--font-weight-medium)',
                              color: 'var(--content-base-enable)',
                              textWrap: 'pretty',
                            }}
                          >
                            {t(v.art?.title)}
                          </h1>
                          <figure style={{ margin: '4px -20px 0' }}>
                            <div
                              style={{
                                position: 'relative',
                                aspectRatio: '16 / 9',
                                overflow: 'hidden',
                                background: 'var(--background-static-dark-raised)',
                              }}
                            >
                              <div className={`lt-mont ${s(v.artFx)}`}>
                                <img src={v.artS1} alt="" className="lt-m1" />
                                <img src={v.artS2} alt="" className="lt-m2" />
                                <img src={v.artS3} alt="" className="lt-m3" />
                                <span className="lt-fxl" aria-hidden="true" />
                              </div>
                            </div>
                          </figure>
                          <p
                            style={{
                              margin: '0',
                              fontFamily: 'var(--text-title-4-font-family)',
                              fontSize: 'var(--text-title-4-font-size)',
                              lineHeight: 'var(--text-title-4-line-height)',
                              letterSpacing: 'var(--text-title-4-letter-spacing)',
                              fontWeight: 'var(--font-weight-medium)',
                              color: 'var(--content-secondary-enable)',
                            }}
                          >
                            {t(v.art?.chapo)}
                          </p>
                          <div style={{ display: 'flex' }}>
                            <DS.Button variant="secondary" size="sm" leftIcon={v.audioIcon}>
                              Écouter
                            </DS.Button>
                          </div>
                          <div
                            style={{
                              marginTop: '8px',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '16px',
                              fontFamily: 'var(--font-sans)',
                            }}
                          >
                            <DS.Authors authors={v.art?.authors} roles={v.art?.location} />
                            <div
                              style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '8px',
                                fontSize: 'var(--text-xs-font-size)',
                                lineHeight: 'var(--text-xs-line-height)',
                                color: 'var(--content-secondary-enable)',
                              }}
                            >
                              <span>
                                {t(v.art?.published)} / {t(v.art?.modified)}
                              </span>
                              <span
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '4px',
                                  '--content-base-enable': 'var(--content-secondary-enable)',
                                }}
                              >
                                <DS.Glyph name="Stopwatch" size={v.twelve} />
                                {t(v.art?.readTime)}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div
                          style={{
                            padding: '16px 20px 0',
                            fontFamily: 'var(--font-serif)',
                            fontSize: 'var(--text-md-font-size)',
                            lineHeight: '1.6',
                            color: 'var(--content-base-enable)',
                          }}
                        >
                          {(v.artBlocks || []).map((b23, i23) => (
                            <Fragment key={i23}>
                              {b23?.isP ? (
                                <>
                                  <p style={{ margin: '0 0 20px' }}>{t(b23?.text)}</p>
                                </>
                              ) : null}
                              {b23?.isH ? (
                                <>
                                  <h2
                                    style={{
                                      fontFamily: 'var(--font-sans)',
                                      margin: '8px 0 14px',
                                      fontSize: 'var(--text-xl-font-size)',
                                      lineHeight: '1.2',
                                      fontWeight: '600',
                                      color: 'var(--content-base-enable)',
                                    }}
                                  >
                                    {t(b23?.text)}
                                  </h2>
                                </>
                              ) : null}
                              {b23?.isPub ? (
                                <>
                                  <div
                                    style={{
                                      height: '250px',
                                      margin: '4px -20px 24px',
                                      background: 'var(--background-secondary-enable)',
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      fontFamily: 'var(--font-sans)',
                                      fontSize: 'var(--text-xs-font-size)',
                                      letterSpacing: '.08em',
                                      textTransform: 'uppercase',
                                      color: 'var(--content-secondary-enable)',
                                    }}
                                  >
                                    Publicité
                                  </div>
                                </>
                              ) : null}
                              {b23?.isLire ? (
                                <>
                                  <p
                                    style={{
                                      margin: '0 0 20px',
                                      fontFamily: 'var(--font-sans)',
                                      fontSize: 'var(--text-md-font-size)',
                                      lineHeight: '1.4',
                                      fontWeight: '600',
                                    }}
                                  >
                                    <span style={{ color: 'var(--content-base-enable)' }}>Lire aussi: </span>
                                    <a
                                      href="#"
                                      style={{
                                        color: 'var(--content-primary-enable)',
                                        fontWeight: '400',
                                        textDecoration: 'underline',
                                        textUnderlineOffset: '3px',
                                      }}
                                    >
                                      {t(b23?.text)}
                                    </a>
                                  </p>
                                </>
                              ) : null}
                            </Fragment>
                          ))}
                        </div>
                        <DS.CarouselRecirculation
                          title="Pour vous"
                          variant="dark"
                          layout="carousel"
                          items={v.pourVous}
                        />
                        <DS.CarouselRecirculation
                          title="Lire aussi"
                          variant="partner"
                          layout="carousel"
                          items={v.partenaires}
                        />
                        <div style={{ height: '84px', background: 'var(--background-secondary-enable)' }} />
                      </div>
                      <div style={{ position: 'absolute', left: '0', right: '0', bottom: '0', zIndex: '5' }}>
                        <DS.BottomNavArticleIOS connected={v.no} onClose={v.closeArticle} />
                      </div>
                    </div>
                  </>
                ) : null}
                {v.isMosaic ? (
                  <>
                    <div
                      className={v.mosAnim}
                      data-theme="dark"
                      style={{
                        position: 'absolute',
                        inset: '0',
                        zIndex: '45',
                        display: 'flex',
                        flexDirection: 'column',
                        background: 'var(--background-static-dark-raised)',
                        color: 'var(--content-base-enable)',
                      }}
                    >
                      <div
                        style={{ flex: 'none', paddingTop: '54px', background: 'var(--background-static-dark-raised)' }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', height: '52px', padding: '0 4px 0 16px' }}>
                          <h1
                            style={{
                              flex: '1',
                              margin: '0',
                              fontFamily: 'var(--font-sans)',
                              fontSize: 'var(--text-3xl-font-size)',
                              lineHeight: 'var(--text-3xl-line-height)',
                              fontWeight: '600',
                            }}
                          >
                            Vidéos
                          </h1>
                          <button
                            onClick={v.goHome}
                            aria-label="Fermer et revenir à l’accueil"
                            style={{
                              width: '44px',
                              height: '44px',
                              border: '0',
                              background: 'transparent',
                              color: 'var(--content-base-enable)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              cursor: 'pointer',
                            }}
                          >
                            <DS.Glyph name="Close" size="24" />
                          </button>
                        </div>
                        <div
                          role="tablist"
                          aria-label="Toutes les vidéos"
                          onPointerDown={v.chipDown}
                          onPointerMove={v.chipMove}
                          onPointerUp={v.chipUp}
                          onPointerLeave={v.chipUp}
                          onWheel={v.chipWheel}
                          style={{
                            display: 'flex',
                            gap: '8px',
                            overflowX: 'auto',
                            padding: '4px 16px 12px',
                            scrollbarWidth: 'none',
                            touchAction: 'pan-x',
                            cursor: 'grab',
                            userSelect: 'none',
                          }}
                        >
                          {(v.mosCats || []).map((mc24, i24) => (
                            <Fragment key={i24}>
                              <button
                                role="tab"
                                aria-selected={mc24?.on}
                                aria-disabled={mc24?.dis}
                                onClick={mc24?.pick}
                                style={{
                                  opacity: `${s(mc24?.op)}`,
                                  flex: 'none',
                                  height: '34px',
                                  padding: '0 14px',
                                  borderRadius: '9999px',
                                  border: `1px solid ${s(mc24?.bd)}`,
                                  background: `${s(mc24?.bg)}`,
                                  color: `${s(mc24?.fg)}`,
                                  fontFamily: 'var(--font-sans)',
                                  fontSize: 'var(--text-sm-font-size)',
                                  fontWeight: '600',
                                  whiteSpace: 'nowrap',
                                  cursor: `${s(mc24?.cur)}`,
                                }}
                              >
                                {t(mc24?.name)}
                              </button>
                            </Fragment>
                          ))}
                        </div>
                      </div>
                      <div
                        style={{
                          flex: '1',
                          minHeight: '0',
                          overflowY: 'auto',
                          scrollbarWidth: 'none',
                          padding: '12px 12px 96px',
                        }}
                      >
                        <button
                          onClick={v.openRevue}
                          aria-label={`Regarder ${s(v.rev?.name)}`}
                          style={{
                            position: 'relative',
                            display: 'block',
                            width: '100%',
                            aspectRatio: '16 / 9',
                            marginBottom: '12px',
                            padding: '0',
                            border: '0',
                            borderRadius: '8px',
                            overflow: 'hidden',
                            cursor: 'pointer',
                            textAlign: 'left',
                            background: '#111',
                          }}
                        >
                          <div className={`lt-mont ${s(v.rev?.cover?.fx)}`}>
                            <img src={v.rev?.cover?.s1} alt="" className="lt-m1" />
                            <img src={v.rev?.cover?.s2} alt="" className="lt-m2" />
                            <img src={v.rev?.cover?.s3} alt="" className="lt-m3" />
                            <span className="lt-fxl" aria-hidden="true" />
                          </div>
                          <span
                            aria-hidden="true"
                            style={{
                              position: 'absolute',
                              inset: '0',
                              background:
                                'linear-gradient(180deg, color-mix(in srgb, var(--background-static-dark-raised) 20%, transparent) 0%, color-mix(in srgb, var(--background-static-dark-raised) 90%, transparent) 100%)',
                            }}
                          />
                          <span
                            style={{
                              position: 'absolute',
                              left: '14px',
                              top: '12px',
                              height: '24px',
                              padding: '0 10px',
                              borderRadius: '9999px',
                              background: 'var(--background-primary-enable)',
                              color: 'var(--content-static-light)',
                              fontFamily: 'var(--font-sans)',
                              fontSize: 'var(--text-xs-font-size)',
                              fontWeight: '600',
                              display: 'flex',
                              alignItems: 'center',
                            }}
                          >
                            {t(v.rev?.badge)}
                          </span>
                          <span
                            style={{
                              position: 'absolute',
                              left: '14px',
                              right: '14px',
                              bottom: '12px',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '4px',
                              color: 'var(--content-static-light)',
                            }}
                          >
                            <span
                              style={{
                                fontFamily: 'var(--font-heading)',
                                fontSize: 'var(--text-xl-font-size)',
                                lineHeight: 'var(--text-xl-line-height)',
                                fontWeight: '500',
                              }}
                            >
                              {t(v.rev?.name)}
                            </span>
                            <span
                              style={{
                                fontFamily: 'var(--font-sans)',
                                fontSize: 'var(--text-sm-font-size)',
                                lineHeight: 'var(--text-sm-line-height)',
                                opacity: '.85',
                              }}
                            >
                              {t(v.rev?.sub)}
                            </span>
                          </span>
                        </button>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                          {(v.mosTiles || []).map((mt25, i25) => (
                            <Fragment key={i25}>
                              <button
                                onClick={mt25?.open}
                                aria-label={mt25?.aria}
                                style={{
                                  position: 'relative',
                                  display: 'block',
                                  aspectRatio: '9 / 16',
                                  padding: '0',
                                  border: '0',
                                  borderRadius: '6px',
                                  overflow: 'hidden',
                                  background: 'var(--background-static-dark-raised)',
                                  cursor: 'pointer',
                                  textAlign: 'left',
                                }}
                              >
                                <img
                                  src={mt25?.img}
                                  alt=""
                                  draggable="false"
                                  className={mt25?.kb}
                                  style={{
                                    position: 'absolute',
                                    inset: '0',
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                  }}
                                />
                                <span
                                  aria-hidden="true"
                                  style={{
                                    position: 'absolute',
                                    inset: '0',
                                    background:
                                      'linear-gradient(180deg, transparent 45%, color-mix(in srgb, var(--background-static-dark-raised) 90%, transparent) 100%)',
                                  }}
                                />
                                <span
                                  style={{
                                    position: 'absolute',
                                    left: '8px',
                                    top: '8px',
                                    height: '24px',
                                    padding: '0 8px 0 4px',
                                    borderRadius: '9999px',
                                    background: 'var(--background-scrim)',
                                    color: 'var(--content-static-light)',
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: 'var(--text-xs-font-size)',
                                    fontWeight: '500',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '2px',
                                  }}
                                >
                                  <DS.Glyph name="Play" size="16" />
                                  {t(mt25?.dur)}
                                </span>
                                <span
                                  style={{
                                    position: 'absolute',
                                    left: '10px',
                                    right: '10px',
                                    bottom: '10px',
                                    color: 'var(--content-static-light)',
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: 'var(--text-sm-font-size)',
                                    lineHeight: 'var(--text-sm-line-height)',
                                    fontWeight: '600',
                                    display: '-webkit-box',
                                    WebkitLineClamp: '4',
                                    WebkitBoxOrient: 'vertical',
                                    overflow: 'hidden',
                                  }}
                                >
                                  {t(mt25?.title)}
                                </span>
                              </button>
                            </Fragment>
                          ))}
                        </div>
                      </div>
                    </div>
                  </>
                ) : null}
                {v.isRevue ? (
                  <>
                    <div
                      className="lt-sheet-in lt-revroot"
                      style={{
                        position: 'absolute',
                        inset: '0',
                        zIndex: '55',
                        background: 'var(--background-static-dark-raised)',
                        color: 'var(--content-static-light)',
                        overflow: 'hidden',
                      }}
                    >
                      {(v.revItems || []).map((ri26, i26) => (
                        <Fragment key={i26}>
                          {ri26?.on ? (
                            <>
                              <div className="lt-in" style={{ position: 'absolute', inset: '0' }}>
                                <div className={`lt-mont ${s(ri26?.fx)}`}>
                                  <img src={ri26?.s1} alt="" className="lt-m1" />
                                  <img src={ri26?.s2} alt="" className="lt-m2" />
                                  <img src={ri26?.s3} alt="" className="lt-m3" />
                                  <span className="lt-fxl" aria-hidden="true" />
                                </div>
                                <span
                                  aria-hidden="true"
                                  style={{
                                    position: 'absolute',
                                    inset: '0',
                                    background:
                                      'linear-gradient(180deg, color-mix(in srgb, var(--background-static-dark-raised) 70%, transparent) 0%, transparent 28%, transparent 42%, color-mix(in srgb, var(--background-static-dark-raised) 95%, transparent) 100%)',
                                  }}
                                />
                                <div
                                  style={{
                                    position: 'absolute',
                                    left: '20px',
                                    right: '20px',
                                    bottom: '44px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '10px',
                                  }}
                                >
                                  <span
                                    style={{
                                      alignSelf: 'flex-start',
                                      height: '24px',
                                      padding: '0 10px',
                                      borderRadius: '4px',
                                      background: 'var(--background-scrim)',
                                      fontFamily: 'var(--font-sans)',
                                      fontSize: 'var(--text-xs-font-size)',
                                      fontWeight: '600',
                                      letterSpacing: '.04em',
                                      display: 'flex',
                                      alignItems: 'center',
                                    }}
                                  >
                                    {t(ri26?.n)} · {t(ri26?.rub)}
                                  </span>
                                  <span
                                    style={{
                                      fontFamily: 'var(--font-heading)',
                                      fontSize: 'var(--text-2xl-font-size)',
                                      lineHeight: 'var(--text-2xl-line-height)',
                                      fontWeight: '500',
                                      textWrap: 'pretty',
                                    }}
                                  >
                                    {t(ri26?.title)}
                                  </span>
                                  <span
                                    style={{
                                      fontFamily: 'var(--font-sans)',
                                      fontSize: 'var(--text-md-font-size)',
                                      lineHeight: 'var(--text-md-line-height)',
                                      opacity: '.92',
                                    }}
                                  >
                                    {t(ri26?.text)}
                                  </span>
                                  <div data-theme="dark" style={{ display: 'flex', paddingTop: '4px' }}>
                                    <DS.Button variant="secondary" size="sm" onClick={ri26?.read}>
                                      Lire l’article
                                    </DS.Button>
                                  </div>
                                </div>
                              </div>
                            </>
                          ) : null}
                        </Fragment>
                      ))}
                      <button
                        onClick={v.revPrev}
                        aria-label="Sujet précédent"
                        style={{
                          position: 'absolute',
                          left: '0',
                          top: '120px',
                          bottom: '260px',
                          width: '35%',
                          border: '0',
                          background: 'transparent',
                          cursor: 'pointer',
                        }}
                      />
                      <button
                        onClick={v.revNext}
                        aria-label="Sujet suivant"
                        style={{
                          position: 'absolute',
                          right: '0',
                          top: '120px',
                          bottom: '260px',
                          width: '65%',
                          border: '0',
                          background: 'transparent',
                          cursor: 'pointer',
                        }}
                      />
                      <div
                        style={{
                          position: 'absolute',
                          left: '12px',
                          right: '12px',
                          top: '56px',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '10px',
                        }}
                      >
                        <div style={{ display: 'flex', gap: '4px' }}>
                          {(v.revSegs || []).map((sg27, i27) => (
                            <Fragment key={i27}>
                              <span
                                style={{
                                  flex: '1',
                                  height: '3px',
                                  borderRadius: '9999px',
                                  background: 'color-mix(in srgb, var(--content-static-light) 30%, transparent)',
                                  overflow: 'hidden',
                                }}
                              >
                                <span
                                  className={sg27?.cls}
                                  style={{
                                    display: 'block',
                                    height: '3px',
                                    width: `${s(sg27?.w)}`,
                                    background: 'var(--content-static-light)',
                                  }}
                                />
                              </span>
                            </Fragment>
                          ))}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <div style={{ flex: '1', display: 'flex', flexDirection: 'column' }}>
                            <span
                              style={{
                                fontFamily: 'var(--font-sans)',
                                fontSize: 'var(--text-md-font-size)',
                                fontWeight: '600',
                              }}
                            >
                              {t(v.rev?.name)}
                            </span>
                            <span
                              style={{
                                fontFamily: 'var(--font-sans)',
                                fontSize: 'var(--text-xs-font-size)',
                                opacity: '.8',
                              }}
                            >
                              {t(v.rev?.sub)}
                            </span>
                          </div>
                          <button
                            onClick={v.closeRevue}
                            aria-label="Fermer la revue"
                            style={{
                              width: '44px',
                              height: '44px',
                              border: '0',
                              background: 'transparent',
                              color: 'var(--content-static-light)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              cursor: 'pointer',
                            }}
                          >
                            <DS.Glyph name="Close" size="24" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </>
                ) : null}
                {v.isReader ? (
                  <>
                    <div
                      data-rdr="1"
                      className={`${s(v.readerAnim)} ${s(v.rdLand)}`}
                      onPointerDown={v.onDown}
                      onPointerUp={v.onUp}
                      onWheel={v.onWheel}
                      style={{
                        position: 'absolute',
                        top: '0',
                        bottom: '0',
                        left: `${s(v.rdInset)}px`,
                        right: `${s(v.rdInset)}px`,
                        boxShadow: '0 0 0 600px var(--background-static-dark)',
                        zIndex: '50',
                        overflow: 'hidden',
                        background: 'var(--background-static-dark-raised)',
                        touchAction: `${s(v.readerTouch)}`,
                        userSelect: 'none',
                      }}
                    >
                      <div
                        style={{
                          position: 'absolute',
                          inset: '0',
                          transform: `translateY(${s(v.stackY)})`,
                          transition: 'transform .38s cubic-bezier(.2,.8,.2,1)',
                        }}
                      >
                        {(v.slides || []).map((v28, i28) => (
                          <Fragment key={i28}>
                            <div data-slide="1" style={{ position: 'relative', height: '100%', overflow: 'hidden' }}>
                              {v28?.tall ? (
                                <>
                                  <img
                                    src={v28?.img}
                                    alt=""
                                    draggable="false"
                                    className={`${s(v28?.kb)} lt-media`}
                                    style={{
                                      position: 'absolute',
                                      top: '0',
                                      bottom: '0',
                                      left: `${s(v.mediaL)}`,
                                      width: `${s(v.mediaW)}`,
                                      height: '100%',
                                      objectFit: 'cover',
                                    }}
                                  />
                                </>
                              ) : null}
                              {v28?.isGta ? (
                                <>
                                  <video
                                    data-short="1"
                                    className="lt-media"
                                    data-on={v28?.onStr}
                                    src={v28?.clipV}
                                    loop
                                    playsInline
                                    muted
                                    preload="auto"
                                    style={{
                                      position: 'absolute',
                                      top: '0',
                                      bottom: '0',
                                      left: `${s(v.mediaL)}`,
                                      width: `${s(v.mediaW)}`,
                                      height: '100%',
                                      objectFit: `${s(v28?.clipFit)}`,
                                      background: 'var(--background-static-dark-raised)',
                                    }}
                                  />
                                </>
                              ) : null}
                              {v28?.wide ? (
                                <>
                                  <img
                                    src={v28?.img}
                                    alt=""
                                    draggable="false"
                                    style={{
                                      position: 'absolute',
                                      inset: '-40px',
                                      width: 'calc(100% + 80px)',
                                      height: 'calc(100% + 80px)',
                                      objectFit: 'cover',
                                      filter: 'blur(28px) brightness(.55)',
                                    }}
                                  />
                                  <div
                                    style={{
                                      position: 'absolute',
                                      left: '0',
                                      right: '0',
                                      top: '50%',
                                      transform: 'translateY(-62%)',
                                      aspectRatio: '16 / 9',
                                      overflow: 'hidden',
                                    }}
                                  >
                                    <img
                                      src={v28?.img}
                                      alt=""
                                      draggable="false"
                                      className={v28?.kb}
                                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    />
                                  </div>
                                </>
                              ) : null}
                              {v28?.sprite ? (
                                <>
                                  <div
                                    aria-hidden="true"
                                    style={{
                                      position: 'absolute',
                                      top: '0',
                                      bottom: '0',
                                      left: '50%',
                                      height: '100%',
                                      aspectRatio: '16 / 9',
                                      transform: 'translateX(-50%) scale(1.15)',
                                      overflow: 'hidden',
                                      filter: 'blur(28px) brightness(.55)',
                                    }}
                                  >
                                    <img
                                      src={v28?.img}
                                      alt=""
                                      draggable="false"
                                      style={{
                                        position: 'absolute',
                                        width: '800%',
                                        height: '800%',
                                        maxWidth: 'none',
                                        left: `${s(v28?.sx)}`,
                                        top: `${s(v28?.sy)}`,
                                      }}
                                    />
                                  </div>
                                  <div
                                    style={{
                                      position: 'absolute',
                                      left: '0',
                                      right: '0',
                                      top: '50%',
                                      transform: 'translateY(-62%)',
                                      aspectRatio: '16 / 9',
                                      overflow: 'hidden',
                                    }}
                                  >
                                    <div className={v28?.kb} style={{ position: 'absolute', inset: '0' }}>
                                      <img
                                        src={v28?.img}
                                        alt=""
                                        draggable="false"
                                        style={{
                                          position: 'absolute',
                                          width: '800%',
                                          height: '800%',
                                          maxWidth: 'none',
                                          left: `${s(v28?.sx)}`,
                                          top: `${s(v28?.sy)}`,
                                        }}
                                      />
                                    </div>
                                  </div>
                                </>
                              ) : null}
                              {v28?.adOn ? (
                                <>
                                  <div
                                    role="region"
                                    aria-label="Publicité"
                                    style={{
                                      position: 'absolute',
                                      inset: '0',
                                      overflow: 'hidden',
                                      background: 'var(--background-static-dark-raised)',
                                    }}
                                  >
                                    <img
                                      src={v.ad?.img}
                                      alt=""
                                      className="lt-kb"
                                      style={{
                                        position: 'absolute',
                                        inset: '0',
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover',
                                      }}
                                    />
                                  </div>
                                </>
                              ) : null}
                              {v28?.adOn ? (
                                <>
                                  <div
                                    style={{
                                      position: 'absolute',
                                      zIndex: '7',
                                      top: '104px',
                                      left: '16px',
                                      right: '64px',
                                      display: 'flex',
                                      alignItems: 'flex-start',
                                      gap: '10px',
                                      color: 'var(--content-static-light)',
                                    }}
                                  >
                                    <div
                                      style={{
                                        flex: '1',
                                        minWidth: '0',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '6px',
                                      }}
                                    >
                                      <span
                                        style={{
                                          alignSelf: 'flex-start',
                                          height: '22px',
                                          padding: '0 8px',
                                          borderRadius: '4px',
                                          background: 'var(--background-scrim)',
                                          fontSize: 'var(--text-xs-font-size)',
                                          lineHeight: 'var(--text-xs-line-height)',
                                          fontWeight: '700',
                                          letterSpacing: '.06em',
                                        }}
                                      >
                                        PUBLICITÉ · {t(v.ad?.left)}
                                      </span>
                                      <span
                                        style={{
                                          fontSize: 'var(--text-xs-font-size)',
                                          lineHeight: 'var(--text-xs-line-height)',
                                          fontWeight: '600',
                                          textShadow:
                                            '0 1px 2px color-mix(in srgb, var(--background-static-dark-raised) 60%, transparent)',
                                        }}
                                      >
                                        {t(v.ad?.brand)}
                                      </span>
                                      <span
                                        style={{
                                          fontFamily: 'var(--font-serif)',
                                          fontSize: 'var(--text-lg-font-size)',
                                          lineHeight: 'var(--text-lg-line-height)',
                                          fontWeight: '500',
                                          textShadow:
                                            '0 1px 3px color-mix(in srgb, var(--background-static-dark-raised) 60%, transparent)',
                                        }}
                                      >
                                        {t(v.ad?.line)}
                                      </span>
                                      <div data-theme="dark" style={{ display: 'flex' }}>
                                        <DS.Button variant="filled" size="sm">
                                          En savoir plus
                                        </DS.Button>
                                      </div>
                                    </div>
                                    <button
                                      onClick={v.ad?.skip}
                                      disabled={v.ad?.locked}
                                      style={{
                                        flex: 'none',
                                        height: '36px',
                                        padding: '0 12px',
                                        border:
                                          '1px solid color-mix(in srgb, var(--content-static-light) 50%, transparent)',
                                        borderRadius: '9999px',
                                        background: 'var(--background-scrim)',
                                        color: 'var(--content-static-light)',
                                        fontFamily: 'var(--font-sans)',
                                        fontSize: 'var(--text-sm-font-size)',
                                        fontWeight: '500',
                                        cursor: 'pointer',
                                        whiteSpace: 'nowrap',
                                        opacity: `${s(v.ad?.skipOpacity)}`,
                                      }}
                                    >
                                      {t(v.ad?.skipLabel)}
                                    </button>
                                  </div>
                                </>
                              ) : null}
                              <div
                                aria-hidden="true"
                                style={{
                                  position: 'absolute',
                                  inset: '0',
                                  background:
                                    'linear-gradient(180deg, color-mix(in srgb, var(--background-static-dark-raised) 60%, transparent) 0%, transparent 22%, transparent 48%, color-mix(in srgb, var(--background-static-dark-raised) 90%, transparent) 100%)',
                                }}
                              />
                              {v28?.active ? (
                                <>
                                  <div
                                    data-scrub="1"
                                    role="slider"
                                    aria-label="Progression de la vidéo"
                                    style={{
                                      position: 'absolute',
                                      zIndex: '6',
                                      left: `${s(v.barL)}`,
                                      width: `${s(v.barW)}`,
                                      bottom: '6px',
                                      height: '36px',
                                      display: 'flex',
                                      alignItems: 'center',
                                    }}
                                  >
                                    <div
                                      className="lt-trk"
                                      style={{
                                        width: '100%',
                                        borderRadius: '9999px',
                                        background: 'color-mix(in srgb, var(--content-static-light) 30%, transparent)',
                                      }}
                                    >
                                      <div
                                        data-sprog="1"
                                        style={{
                                          height: '100%',
                                          width: '0%',
                                          background: 'var(--content-static-light)',
                                          transition: 'width .25s linear',
                                        }}
                                      />
                                    </div>
                                  </div>
                                </>
                              ) : null}
                              {v28?.subOn ? (
                                <>
                                  {v.subWide ? (
                                    <>
                                      <span
                                        style={{
                                          position: 'absolute',
                                          zIndex: '2',
                                          left: `${s(v.barL)}`,
                                          width: `${s(v.barW)}`,
                                          bottom: '64px',
                                          textAlign: 'center',
                                          pointerEvents: 'none',
                                        }}
                                      >
                                        <span
                                          style={{
                                            padding: '4px 10px',
                                            borderRadius: '4px',
                                            background: 'var(--background-scrim)',
                                            color: 'var(--content-static-light)',
                                            fontSize: 'var(--text-md-font-size)',
                                            lineHeight: 'var(--text-md-line-height)',
                                            fontWeight: '500',
                                            boxDecorationBreak: 'clone',
                                            WebkitBoxDecorationBreak: 'clone',
                                          }}
                                        >
                                          {t(v28?.sub)}
                                        </span>
                                      </span>
                                    </>
                                  ) : null}
                                </>
                              ) : null}
                              <div
                                className="lt-rtext"
                                style={{
                                  position: 'absolute',
                                  left: `${s(v.rtextL)}`,
                                  right: `${s(v.textR)}`,
                                  transition: 'left .25s ease',
                                  maxWidth: `${s(v.textMax)}`,
                                  bottom: `${s(v.textBottom)}px`,
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '10px',
                                }}
                              >
                                {v28?.subIn ? (
                                  <>
                                    <span
                                      style={{
                                        alignSelf: 'flex-start',
                                        padding: '4px 10px',
                                        borderRadius: '4px',
                                        background: 'var(--background-scrim)',
                                        color: 'var(--content-static-light)',
                                        fontSize: 'var(--text-md-font-size)',
                                        lineHeight: 'var(--text-md-line-height)',
                                        fontWeight: '500',
                                      }}
                                    >
                                      {t(v28?.sub)}
                                    </span>
                                  </>
                                ) : null}
                                {v28?.hasSponsor ? (
                                  <>
                                    <span
                                      style={{
                                        fontSize: 'var(--text-xs-font-size)',
                                        lineHeight: 'var(--text-xs-line-height)',
                                        fontWeight: '500',
                                        color: 'var(--content-static-light)',
                                        opacity: '.85',
                                      }}
                                    >
                                      ⓘ {t(v28?.sponsor)}
                                    </span>
                                  </>
                                ) : null}
                                <div
                                  style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '8px',
                                    alignItems: 'flex-start',
                                    paddingTop: '4px',
                                  }}
                                >
                                  {v28?.hasLong ? (
                                    <>
                                      <span
                                        style={{
                                          fontSize: 'var(--text-xs-font-size)',
                                          lineHeight: 'var(--text-xs-line-height)',
                                          color: 'var(--content-static-light)',
                                        }}
                                      >
                                        Ce court est tiré du grand format « {t(v28?.longTitle)} » · {t(v28?.longDur)}
                                      </span>
                                    </>
                                  ) : null}
                                  <div data-theme="dark" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                    {v28?.hasHoriz ? (
                                      <>
                                        <DS.Button variant="filled" size="sm" onClick={v28?.openHoriz}>
                                          Voir la vidéo · {t(v28?.horizDur)}
                                        </DS.Button>
                                      </>
                                    ) : null}
                                    {v28?.hasLong ? (
                                      <>
                                        <span className="lt-lightbtn" style={{ display: 'flex' }}>
                                          <DS.Button variant="secondary" size="sm" onClick={v28?.openLong}>
                                            Grand format
                                          </DS.Button>
                                        </span>
                                      </>
                                    ) : null}
                                    <span className="lt-lightbtn" style={{ display: 'flex' }}>
                                      <DS.Button variant="secondary" size="sm" onClick={v28?.readArt}>
                                        Lire l’article
                                      </DS.Button>
                                    </span>
                                  </div>
                                </div>
                              </div>
                              <div
                                style={{
                                  position: 'absolute',
                                  right: `${s(v.railRight)}`,
                                  bottom: `${s(v.railBottom)}px`,
                                  display: 'flex',
                                  flexDirection: 'column',
                                  alignItems: 'center',
                                  gap: '12px',
                                  color: 'var(--content-static-light)',
                                }}
                              >
                                <button
                                  aria-label="Partager"
                                  title="Partager"
                                  style={{
                                    width: '44px',
                                    height: '44px',
                                    padding: '0',
                                    border: '0',
                                    borderRadius: '9999px',
                                    background: 'transparent',
                                    color: 'var(--content-static-light)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer',
                                  }}
                                >
                                  <DS.Glyph name="Share" size="24" />
                                </button>
                                <button
                                  aria-label="Regarder plus tard"
                                  title="Regarder plus tard"
                                  style={{
                                    width: '44px',
                                    height: '44px',
                                    padding: '0',
                                    border: '0',
                                    borderRadius: '9999px',
                                    background: 'transparent',
                                    color: 'var(--content-static-light)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer',
                                  }}
                                >
                                  <DS.Glyph name="Save" size="24" />
                                </button>
                              </div>
                            </div>
                          </Fragment>
                        ))}
                      </div>
                      {v.navArrows ? (
                        <>
                          <div
                            style={{
                              position: 'absolute',
                              zIndex: '7',
                              right: `${s(v.arrowsR)}`,
                              top: '50%',
                              transform: 'translateY(-50%)',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '12px',
                            }}
                          >
                            <button
                              onClick={v.goPrev}
                              aria-label="Vidéo précédente"
                              style={{
                                width: '52px',
                                height: '52px',
                                border: '0',
                                borderRadius: '9999px',
                                background: 'color-mix(in srgb, var(--content-static-light) 16%, transparent)',
                                color: 'var(--content-static-light)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                              }}
                            >
                              <DS.Glyph name="ArrowUp" size="22" />
                            </button>
                            <button
                              onClick={v.goNext}
                              aria-label="Vidéo suivante"
                              style={{
                                width: '52px',
                                height: '52px',
                                border: '0',
                                borderRadius: '9999px',
                                background: 'color-mix(in srgb, var(--content-static-light) 16%, transparent)',
                                color: 'var(--content-static-light)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                              }}
                            >
                              <DS.Glyph name="ArrowDown" size="22" />
                            </button>
                          </div>
                        </>
                      ) : null}
                      {v.seekL ? (
                        <>
                          <div
                            aria-hidden="true"
                            className="lt-fade"
                            style={{
                              position: 'absolute',
                              zIndex: '6',
                              left: '0',
                              top: '25%',
                              bottom: '25%',
                              width: '42%',
                              borderRadius: '0 9999px 9999px 0',
                              background: 'color-mix(in srgb, var(--content-static-light) 14%, transparent)',
                              color: 'var(--content-static-light)',
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'center',
                              justifyContent: 'center',
                              gap: '4px',
                              pointerEvents: 'none',
                              fontSize: 'var(--text-sm-font-size)',
                              fontWeight: '600',
                            }}
                          >
                            <span style={{ fontSize: 'var(--text-xl-font-size)', letterSpacing: '-4px' }}>◀◀</span>
                            10 s
                          </div>
                        </>
                      ) : null}
                      {v.seekR ? (
                        <>
                          <div
                            aria-hidden="true"
                            className="lt-fade"
                            style={{
                              position: 'absolute',
                              zIndex: '6',
                              right: '0',
                              top: '25%',
                              bottom: '25%',
                              width: '42%',
                              borderRadius: '9999px 0 0 9999px',
                              background: 'color-mix(in srgb, var(--content-static-light) 14%, transparent)',
                              color: 'var(--content-static-light)',
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'center',
                              justifyContent: 'center',
                              gap: '4px',
                              pointerEvents: 'none',
                              fontSize: 'var(--text-sm-font-size)',
                              fontWeight: '600',
                            }}
                          >
                            <span style={{ fontSize: 'var(--text-xl-font-size)', letterSpacing: '-4px' }}>▶▶</span>
                            10 s
                          </div>
                        </>
                      ) : null}
                      {v.x2On ? (
                        <>
                          <div
                            role="status"
                            style={{
                              position: 'absolute',
                              zIndex: '7',
                              left: '50%',
                              top: '104px',
                              transform: 'translateX(-50%)',
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'center',
                              gap: '6px',
                              pointerEvents: 'none',
                              color: 'var(--content-static-light)',
                            }}
                          >
                            <span
                              style={{
                                height: '32px',
                                padding: '0 14px',
                                borderRadius: '9999px',
                                background: 'var(--background-scrim)',
                                display: 'flex',
                                alignItems: 'center',
                                fontSize: 'var(--text-sm-font-size)',
                                fontWeight: '600',
                                whiteSpace: 'nowrap',
                              }}
                            >
                              Vitesse ×2 ▶▶
                            </span>
                            <span
                              style={{
                                fontSize: 'var(--text-xs-font-size)',
                                fontWeight: '500',
                                whiteSpace: 'nowrap',
                                textShadow:
                                  '0 1px 2px color-mix(in srgb, var(--background-static-dark-raised) 60%, transparent)',
                              }}
                            >
                              ↓ Glisser vers le bas pour verrouiller
                            </span>
                          </div>
                        </>
                      ) : null}
                      {v.x2Locked ? (
                        <>
                          <button
                            onClick={v.x2Unlock}
                            aria-label="Vitesse ×2 verrouillée. Revenir à la vitesse normale"
                            style={{
                              position: 'absolute',
                              zIndex: '7',
                              left: '50%',
                              top: '104px',
                              transform: 'translateX(-50%)',
                              height: '36px',
                              padding: '0 14px',
                              border: '0',
                              borderRadius: '9999px',
                              background: 'var(--background-base-enable)',
                              color: 'var(--content-base-enable)',
                              fontFamily: 'var(--font-sans)',
                              fontSize: 'var(--text-sm-font-size)',
                              fontWeight: '600',
                              whiteSpace: 'nowrap',
                              cursor: 'pointer',
                            }}
                          >
                            ×2 verrouillé · Revenir à ×1
                          </button>
                        </>
                      ) : null}
                      <div
                        style={{
                          position: 'absolute',
                          left: '8px',
                          right: '8px',
                          top: `${s(v.chromeTop)}px`,
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                        }}
                      >
                        <button
                          onClick={v.openCats}
                          aria-label="Toutes les vidéos, de la plus récente à la plus ancienne"
                          title="Toutes les vidéos"
                          style={{
                            width: '44px',
                            height: '44px',
                            border: '0',
                            borderRadius: '9999px',
                            background: 'transparent',
                            color: 'var(--content-static-light)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                        >
                          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 640 640" fill="currentColor">
                            <path d="M320 128C426 128 512 214 512 320C512 426 426 512 320 512C254.8 512 197.1 479.5 162.4 429.7C152.3 415.2 132.3 411.7 117.8 421.8C103.3 431.9 99.8 451.9 109.9 466.4C156.1 532.6 233 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C234.3 64 158.5 106.1 112 170.7L112 144C112 126.3 97.7 112 80 112C62.3 112 48 126.3 48 144L48 256C48 273.7 62.3 288 80 288L104.6 288C105.1 288 105.6 288 106.1 288L192.1 288C209.8 288 224.1 273.7 224.1 256C224.1 238.3 209.8 224 192.1 224L153.8 224C186.9 166.6 249 128 320 128zM344 216C344 202.7 333.3 192 320 192C306.7 192 296 202.7 296 216L296 320C296 326.4 298.5 332.5 303 337L375 409C384.4 418.4 399.6 418.4 408.9 409C418.2 399.6 418.3 384.4 408.9 375.1L343.9 310.1L343.9 216z" />
                          </svg>
                        </button>
                        <span style={{ flex: '1' }} />
                        <button
                          onClick={v.toggleMute}
                          aria-label={v.muteLabel}
                          style={{
                            width: '44px',
                            height: '44px',
                            border: '0',
                            borderRadius: '9999px',
                            background: 'transparent',
                            color: 'var(--content-static-light)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                        >
                          {v.muted ? (
                            <>
                              <DS.Glyph name="Mute" size="24" />
                            </>
                          ) : null}
                          {v.unmuted ? (
                            <>
                              <DS.Glyph name="Volume" size="24" />
                            </>
                          ) : null}
                        </button>
                        <button
                          onClick={v.goHome}
                          aria-label="Fermer et revenir à l’accueil"
                          style={{
                            width: '44px',
                            height: '44px',
                            border: '0',
                            borderRadius: '9999px',
                            background: 'transparent',
                            color: 'var(--content-static-light)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                        >
                          <DS.Glyph name="Close" size="24" />
                        </button>
                      </div>
                      {v.showSwipeHint ? (
                        <>
                          <span
                            style={{
                              position: 'absolute',
                              left: '50%',
                              transform: 'translateX(-50%)',
                              bottom: `${s(v.hintBottom)}px`,
                              fontSize: 'var(--text-xs-font-size)',
                              lineHeight: 'var(--text-xs-line-height)',
                              fontWeight: '500',
                              color: 'var(--content-static-light)',
                              opacity: '.85',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '4px',
                              pointerEvents: 'none',
                            }}
                          >
                            <DS.Glyph name="ChevronUp" size="14" />
                            {t(v.swipeHint)}
                          </span>
                        </>
                      ) : null}
                      {v.sheet ? (
                        <>
                          <button
                            onClick={v.closeCats}
                            onPointerDown={v.stop}
                            onPointerUp={v.stop}
                            aria-label="Fermer le sommaire"
                            style={{
                              position: 'absolute',
                              inset: '0',
                              zIndex: '7',
                              border: '0',
                              padding: '0',
                              background: 'transparent',
                              cursor: 'default',
                            }}
                          />
                          <div
                            onPointerDown={v.stop}
                            onPointerUp={v.stop}
                            onWheel={v.stop}
                            className="lt-rail-in"
                            role="navigation"
                            aria-label="Toutes les vidéos, de la plus récente à la plus ancienne"
                            style={{
                              position: 'absolute',
                              zIndex: '8',
                              top: `${s(v.railTop)}px`,
                              left: '0',
                              bottom: `${s(v.railBot)}px`,
                              width: '156px',
                              display: 'flex',
                              flexDirection: 'column',
                              background:
                                'linear-gradient(90deg, color-mix(in srgb, var(--background-static-dark-raised) 80%, transparent) 0%, color-mix(in srgb, var(--background-static-dark-raised) 50%, transparent) 60%, transparent 100%)',
                            }}
                          >
                            <div
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                padding: '0 8px 8px 16px',
                                minHeight: '28px',
                              }}
                            >
                              <span
                                style={{
                                  fontSize: 'var(--text-xs-font-size)',
                                  lineHeight: 'var(--text-xs-line-height)',
                                  fontWeight: '700',
                                  letterSpacing: '.09em',
                                  textTransform: 'uppercase',
                                  whiteSpace: 'nowrap',
                                  color: 'var(--content-static-light)',
                                  opacity: '.78',
                                }}
                              >
                                En continu
                              </span>
                            </div>
                            <div
                              className="lt-railsc"
                              style={{
                                flex: '1',
                                minHeight: '0',
                                overflowY: 'auto',
                                overscrollBehavior: 'contain',
                                scrollbarWidth: 'none',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '14px',
                                padding: '10px 8px 10px 16px',
                                WebkitMaskImage: 'linear-gradient(180deg, transparent, #000 6%, #000 94%, transparent)',
                                maskImage: 'linear-gradient(180deg, transparent, #000 6%, #000 94%, transparent)',
                              }}
                            >
                              {(v.cats || []).map((c29, i29) => (
                                <Fragment key={i29}>
                                  {c29?.newDay ? (
                                    <>
                                      <span
                                        style={{
                                          flex: 'none',
                                          marginTop: '8px',
                                          paddingLeft: '2px',
                                          fontSize: 'var(--text-xs-font-size)',
                                          lineHeight: 'var(--text-xs-line-height)',
                                          fontWeight: '700',
                                          letterSpacing: '.1em',
                                          textTransform: 'uppercase',
                                          color: 'var(--content-static-light)',
                                          opacity: '.7',
                                        }}
                                      >
                                        {t(c29?.dayLabel)}
                                      </span>
                                    </>
                                  ) : null}
                                  <button
                                    onClick={c29?.pick}
                                    aria-label={c29?.aria}
                                    aria-current={c29?.current}
                                    title={c29?.name}
                                    style={{
                                      flex: 'none',
                                      display: 'flex',
                                      alignItems: 'center',
                                      gap: '10px',
                                      minHeight: '28px',
                                      padding: '0',
                                      border: '0',
                                      background: 'transparent',
                                      cursor: 'pointer',
                                      fontFamily: 'var(--font-sans)',
                                      textAlign: 'left',
                                    }}
                                  >
                                    <span
                                      style={{
                                        flex: 'none',
                                        display: 'block',
                                        width: `${s(c29?.tw)}`,
                                        height: `${s(c29?.th)}`,
                                        borderRadius: '2px',
                                        background: `${s(c29?.tc)}`,
                                        transition: 'height .2s ease',
                                      }}
                                    />
                                    <span
                                      style={{
                                        fontSize: `${s(c29?.fs)}`,
                                        lineHeight: '18px',
                                        fontWeight: `${s(c29?.fw)}`,
                                        letterSpacing: '.04em',
                                        color: `${s(c29?.fg)}`,
                                        background: `${s(c29?.bg)}`,
                                        borderRadius: '11px',
                                        padding: `${s(c29?.pad)}`,
                                        transition: 'all .2s ease',
                                        whiteSpace: 'nowrap',
                                      }}
                                    >
                                      {t(c29?.time)}
                                    </span>
                                  </button>
                                </Fragment>
                              ))}
                            </div>
                          </div>
                        </>
                      ) : null}
                    </div>
                  </>
                ) : null}
                {v.isLongPortrait ? (
                  <>
                    <div
                      data-theme="dark"
                      style={{
                        flex: '1',
                        minHeight: '0',
                        overflowY: 'auto',
                        scrollbarWidth: 'none',
                        background: 'var(--background-page-base)',
                        color: 'var(--content-base-enable)',
                        paddingTop: '54px',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', height: '48px', padding: '0 4px' }}>
                        <button
                          onClick={v.backFromLong}
                          aria-label="Retour"
                          style={{
                            width: '44px',
                            height: '44px',
                            border: '0',
                            background: 'transparent',
                            color: 'var(--content-base-enable)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            transform: 'scaleX(-1)',
                            cursor: 'pointer',
                          }}
                        >
                          <DS.Glyph name="ChevronRight" size="24" />
                        </button>
                        <span style={{ flex: '1', fontSize: 'var(--text-sm-font-size)', fontWeight: '500' }}>
                          Grand format
                        </span>
                        <button
                          aria-label="Partager"
                          style={{
                            width: '44px',
                            height: '44px',
                            border: '0',
                            background: 'transparent',
                            color: 'var(--content-base-enable)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <DS.Glyph name="Share" size="22" />
                        </button>
                        <button
                          aria-label="Regarder plus tard"
                          style={{
                            width: '44px',
                            height: '44px',
                            border: '0',
                            background: 'transparent',
                            color: 'var(--content-base-enable)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <DS.Glyph name="Save" size="22" />
                        </button>
                      </div>
                      <div
                        style={{
                          position: 'relative',
                          aspectRatio: '16 / 9',
                          overflow: 'hidden',
                          background: 'var(--background-static-dark-raised)',
                        }}
                      >
                        <img
                          src={v.long?.img}
                          alt=""
                          className="lt-kb"
                          style={{
                            position: 'absolute',
                            inset: '0',
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                          }}
                        />
                        {v.longHasClip ? (
                          <>
                            <video
                              data-hz="1"
                              src={v.longClip}
                              autoPlay
                              loop
                              playsInline
                              muted
                              preload="auto"
                              style={{
                                position: 'absolute',
                                inset: '0',
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                background: 'var(--background-static-dark-raised)',
                              }}
                            />
                          </>
                        ) : null}
                        {v.longHasSub ? (
                          <>
                            <span
                              style={{
                                position: 'absolute',
                                left: '50%',
                                transform: 'translateX(-50%)',
                                bottom: '40px',
                                padding: '2px 8px',
                                borderRadius: '4px',
                                background: 'var(--background-scrim)',
                                color: 'var(--content-static-light)',
                                fontSize: 'var(--text-sm-font-size)',
                                lineHeight: 'var(--text-sm-line-height)',
                                fontWeight: '500',
                                whiteSpace: 'nowrap',
                              }}
                            >
                              {t(v.longSub)}
                            </span>
                          </>
                        ) : null}
                        <div
                          data-scrub="1"
                          data-long="1"
                          role="slider"
                          aria-label="Progression du grand format"
                          style={{
                            position: 'absolute',
                            zIndex: '4',
                            left: '12px',
                            right: '12px',
                            bottom: '4px',
                            height: '32px',
                            display: 'flex',
                            alignItems: 'center',
                          }}
                        >
                          <div
                            className="lt-trk"
                            style={{
                              width: '100%',
                              borderRadius: '9999px',
                              background: 'color-mix(in srgb, var(--content-static-light) 30%, transparent)',
                            }}
                          >
                            <div
                              style={{
                                height: '100%',
                                width: `${s(v.longPct)}`,
                                background: 'var(--content-static-light)',
                              }}
                            />
                          </div>
                        </div>
                      </div>
                      <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <span
                          style={{
                            fontSize: 'var(--text-xs-font-size)',
                            lineHeight: 'var(--text-xs-line-height)',
                            fontWeight: '600',
                            letterSpacing: '.04em',
                            color: 'var(--content-secondary-enable)',
                          }}
                        >
                          GRAND FORMAT · {t(v.long?.rub)} · {t(v.long?.dur)}
                        </span>
                        <h1
                          style={{
                            margin: '0',
                            fontFamily: 'var(--font-serif)',
                            fontWeight: '500',
                            fontSize: 'var(--text-3xl-font-size)',
                            lineHeight: 'var(--text-3xl-line-height)',
                            textWrap: 'pretty',
                          }}
                        >
                          {t(v.long?.title)}
                        </h1>
                        <p
                          style={{
                            margin: '0',
                            fontFamily: 'var(--font-serif)',
                            fontSize: 'var(--text-lg-font-size)',
                            lineHeight: 'var(--text-lg-line-height)',
                            color: 'var(--content-secondary-enable)',
                          }}
                        >
                          {t(v.long?.desc)}
                        </p>
                        <div style={{ display: 'flex', paddingTop: '4px' }}>
                          <DS.Button variant="filled" size="sm" onClick={v.longReadArt}>
                            Lire l’article
                          </DS.Button>
                        </div>
                      </div>
                      <div style={{ padding: '0 16px 24px', display: 'flex', flexDirection: 'column' }}>
                        <h2
                          style={{
                            margin: '0 0 4px',
                            fontSize: 'var(--text-md-font-size)',
                            lineHeight: 'var(--text-md-line-height)',
                            fontWeight: '500',
                          }}
                        >
                          Chapitres
                        </h2>
                        {(v.longChaps || []).map((ch30, i30) => (
                          <Fragment key={i30}>
                            <button
                              onClick={ch30?.go}
                              aria-label={ch30?.aria}
                              aria-current={ch30?.on}
                              style={{
                                width: '100%',
                                textAlign: 'left',
                                background: 'transparent',
                                border: '0',
                                fontFamily: 'var(--font-sans)',
                                display: 'flex',
                                gap: '12px',
                                alignItems: 'center',
                                padding: '12px 0 12px 10px',
                                borderBottom: '1px solid var(--border-secondary-enable)',
                                borderLeft: `2px solid ${s(ch30?.mark)}`,
                                fontSize: 'var(--text-sm-font-size)',
                                lineHeight: 'var(--text-sm-line-height)',
                                textDecoration: 'none',
                                color: `${s(ch30?.col)}`,
                                fontWeight: `${s(ch30?.weight)}`,
                                cursor: 'pointer',
                              }}
                            >
                              <span
                                style={{
                                  width: '44px',
                                  color: 'var(--content-secondary-enable)',
                                  fontVariantNumeric: 'tabular-nums',
                                }}
                              >
                                {t(ch30?.t)}
                              </span>
                              <span style={{ flex: '1' }}>{t(ch30?.label)}</span>
                              <DS.Glyph name={ch30?.icon} size="16" />
                            </button>
                          </Fragment>
                        ))}
                      </div>
                    </div>
                  </>
                ) : null}
                {v.isHorizPort ? (
                  <>
                    <div
                      onPointerDown={v.onDown}
                      onPointerUp={v.onUp}
                      onWheel={v.onWheel}
                      data-theme="dark"
                      className={v.hzOpen}
                      style={{
                        position: 'absolute',
                        inset: '0',
                        zIndex: '50',
                        display: 'flex',
                        flexDirection: 'column',
                        overflow: 'hidden',
                        touchAction: 'none',
                        userSelect: 'none',
                        display: 'flex',
                        flexDirection: 'column',
                        background: 'var(--background-static-dark-raised)',
                        color: 'var(--content-static-light)',
                        paddingTop: '54px',
                      }}
                    >
                      <div style={{ height: '52px' }} />
                      <div
                        className={v.hzAnim}
                        style={{
                          flex: '1',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'center',
                          gap: '14px',
                        }}
                      >
                        <div
                          style={{
                            position: 'relative',
                            aspectRatio: '16 / 9',
                            overflow: 'hidden',
                            background: 'var(--background-static-dark-raised)',
                          }}
                        >
                          {v.hz?.isSprite ? (
                            <>
                              <div className="lt-kb" style={{ position: 'absolute', inset: '0' }}>
                                <img
                                  src={v.hz?.img}
                                  alt=""
                                  style={{
                                    position: 'absolute',
                                    width: '800%',
                                    height: '800%',
                                    maxWidth: 'none',
                                    left: `${s(v.hz?.sx)}`,
                                    top: `${s(v.hz?.sy)}`,
                                  }}
                                />
                              </div>
                            </>
                          ) : null}
                          {v.hz?.isImg ? (
                            <>
                              <img
                                src={v.hz?.img}
                                alt=""
                                className="lt-kb"
                                style={{
                                  position: 'absolute',
                                  inset: '0',
                                  width: '100%',
                                  height: '100%',
                                  objectFit: 'cover',
                                }}
                              />
                            </>
                          ) : null}
                          {v.hz?.isGta ? (
                            <>
                              <video
                                data-hz="1"
                                src={v.hz?.clipH}
                                autoPlay
                                loop
                                playsInline
                                muted
                                preload="auto"
                                style={{
                                  position: 'absolute',
                                  inset: '0',
                                  width: '100%',
                                  height: '100%',
                                  objectFit: 'cover',
                                  background: 'var(--background-static-dark-raised)',
                                }}
                              />
                            </>
                          ) : null}
                          {v.ad?.on ? (
                            <>
                              <div
                                role="region"
                                aria-label="Publicité"
                                style={{
                                  position: 'absolute',
                                  inset: '0',
                                  overflow: 'hidden',
                                  background: 'var(--background-static-dark-raised)',
                                }}
                              >
                                <img
                                  src={v.ad?.img}
                                  alt=""
                                  className="lt-kb"
                                  style={{
                                    position: 'absolute',
                                    inset: '0',
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                  }}
                                />
                              </div>
                            </>
                          ) : null}
                          {v.ad?.on ? (
                            <>
                              <div
                                style={{
                                  position: 'absolute',
                                  zIndex: '7',
                                  top: '8px',
                                  left: '10px',
                                  right: '10px',
                                  display: 'flex',
                                  alignItems: 'flex-start',
                                  gap: '10px',
                                  color: 'var(--content-static-light)',
                                }}
                              >
                                <div
                                  style={{
                                    flex: '1',
                                    minWidth: '0',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '6px',
                                  }}
                                >
                                  <span
                                    style={{
                                      alignSelf: 'flex-start',
                                      height: '22px',
                                      padding: '0 8px',
                                      borderRadius: '4px',
                                      background: 'var(--background-scrim)',
                                      fontSize: 'var(--text-xs-font-size)',
                                      lineHeight: 'var(--text-xs-line-height)',
                                      fontWeight: '700',
                                      letterSpacing: '.06em',
                                    }}
                                  >
                                    PUBLICITÉ · {t(v.ad?.left)}
                                  </span>
                                  <span
                                    style={{
                                      fontSize: 'var(--text-xs-font-size)',
                                      lineHeight: 'var(--text-xs-line-height)',
                                      fontWeight: '600',
                                      textShadow:
                                        '0 1px 2px color-mix(in srgb, var(--background-static-dark-raised) 60%, transparent)',
                                    }}
                                  >
                                    {t(v.ad?.brand)}
                                  </span>
                                  <span
                                    style={{
                                      fontFamily: 'var(--font-serif)',
                                      fontSize: 'var(--text-md-font-size)',
                                      lineHeight: 'var(--text-md-line-height)',
                                      fontWeight: '500',
                                      textShadow:
                                        '0 1px 3px color-mix(in srgb, var(--background-static-dark-raised) 60%, transparent)',
                                    }}
                                  >
                                    {t(v.ad?.line)}
                                  </span>
                                  <div data-theme="dark" style={{ display: 'flex' }}>
                                    <DS.Button variant="filled" size="sm">
                                      En savoir plus
                                    </DS.Button>
                                  </div>
                                </div>
                                <button
                                  onClick={v.ad?.skip}
                                  disabled={v.ad?.locked}
                                  style={{
                                    flex: 'none',
                                    height: '36px',
                                    padding: '0 12px',
                                    border:
                                      '1px solid color-mix(in srgb, var(--content-static-light) 50%, transparent)',
                                    borderRadius: '9999px',
                                    background: 'var(--background-scrim)',
                                    color: 'var(--content-static-light)',
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: 'var(--text-sm-font-size)',
                                    fontWeight: '500',
                                    cursor: 'pointer',
                                    whiteSpace: 'nowrap',
                                    opacity: `${s(v.ad?.skipOpacity)}`,
                                  }}
                                >
                                  {t(v.ad?.skipLabel)}
                                </button>
                              </div>
                            </>
                          ) : null}
                          {v.hz?.hasSub ? (
                            <>
                              <span
                                style={{
                                  position: 'absolute',
                                  left: '12px',
                                  right: '12px',
                                  bottom: '12px',
                                  textAlign: 'center',
                                  padding: '2px 8px',
                                  borderRadius: '4px',
                                  background: 'var(--background-scrim)',
                                  fontSize: 'var(--text-sm-font-size)',
                                  lineHeight: 'var(--text-sm-line-height)',
                                  fontWeight: '500',
                                }}
                              >
                                {t(v.hz?.sub)}
                              </span>
                            </>
                          ) : null}
                        </div>
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            padding: '0 12px',
                            height: '24px',
                            opacity: `${s(v.ctrlOp)}`,
                            transition: 'opacity .2s',
                            pointerEvents: `${s(v.ctrlPe)}`,
                          }}
                        >
                          <DS.Glyph name="Pause" size="24" />
                          <span style={{ fontSize: 'var(--text-xs-font-size)', fontWeight: '500', width: '40px' }}>
                            {t(v.hz?.elapsed)}
                          </span>
                          <div
                            aria-hidden="true"
                            style={{
                              flex: '1',
                              height: '4px',
                              borderRadius: '9999px',
                              background: 'color-mix(in srgb, var(--content-static-light) 30%, transparent)',
                            }}
                          >
                            <div
                              style={{
                                height: '4px',
                                borderRadius: '9999px',
                                width: `${s(v.hz?.pct)}`,
                                background: 'var(--background-primary-enable)',
                              }}
                            />
                          </div>
                          <span style={{ fontSize: 'var(--text-xs-font-size)', fontWeight: '500' }}>
                            {t(v.hz?.total)}
                          </span>
                        </div>
                        <div style={{ padding: '4px 16px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                          <span
                            style={{
                              fontSize: 'var(--text-sm-font-size)',
                              lineHeight: 'var(--text-sm-line-height)',
                              opacity: '.8',
                            }}
                          >
                            {t(v.rotateHint)}
                          </span>
                        </div>
                      </div>
                      <div
                        style={{
                          position: 'absolute',
                          right: '10px',
                          bottom: '48px',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          gap: '12px',
                          color: 'var(--content-static-light)',
                        }}
                      >
                        <button
                          aria-label="Partager"
                          title="Partager"
                          style={{
                            width: '44px',
                            height: '44px',
                            padding: '0',
                            border: '0',
                            borderRadius: '9999px',
                            background: 'transparent',
                            color: 'var(--content-static-light)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                        >
                          <DS.Glyph name="Share" size="24" />
                        </button>
                        <button
                          aria-label="Regarder plus tard"
                          title="Regarder plus tard"
                          style={{
                            width: '44px',
                            height: '44px',
                            padding: '0',
                            border: '0',
                            borderRadius: '9999px',
                            background: 'transparent',
                            color: 'var(--content-static-light)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                        >
                          <DS.Glyph name="Save" size="24" />
                        </button>
                      </div>
                      <div
                        style={{
                          position: 'absolute',
                          left: '16px',
                          bottom: '56px',
                          display: 'flex',
                          flexWrap: 'wrap',
                          gap: '8px',
                        }}
                      >
                        <DS.Button variant="filled" size="sm" onClick={v.backToShort}>
                          Voir le format court · {t(v.hz?.shortDur)}
                        </DS.Button>
                        {v.hz?.hasLong ? (
                          <>
                            <span className="lt-lightbtn" style={{ display: 'flex' }}>
                              <DS.Button variant="secondary" size="sm" onClick={v.hz?.openLong}>
                                Grand format
                              </DS.Button>
                            </span>
                          </>
                        ) : null}
                        <span data-theme="dark" className="lt-lightbtn" style={{ display: 'flex' }}>
                          <DS.Button variant="secondary" size="sm" onClick={v.hz?.readArt}>
                            Lire l’article
                          </DS.Button>
                        </span>
                      </div>
                      <div
                        style={{
                          position: 'absolute',
                          zIndex: '5',
                          left: '8px',
                          right: '8px',
                          top: `${s(v.chromeTop)}px`,
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                        }}
                      >
                        <button
                          onClick={v.openCats}
                          aria-label="Toutes les vidéos, de la plus récente à la plus ancienne"
                          title="Toutes les vidéos"
                          style={{
                            width: '44px',
                            height: '44px',
                            border: '0',
                            borderRadius: '9999px',
                            background: 'transparent',
                            color: 'var(--content-static-light)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                        >
                          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 640 640" fill="currentColor">
                            <path d="M320 128C426 128 512 214 512 320C512 426 426 512 320 512C254.8 512 197.1 479.5 162.4 429.7C152.3 415.2 132.3 411.7 117.8 421.8C103.3 431.9 99.8 451.9 109.9 466.4C156.1 532.6 233 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C234.3 64 158.5 106.1 112 170.7L112 144C112 126.3 97.7 112 80 112C62.3 112 48 126.3 48 144L48 256C48 273.7 62.3 288 80 288L104.6 288C105.1 288 105.6 288 106.1 288L192.1 288C209.8 288 224.1 273.7 224.1 256C224.1 238.3 209.8 224 192.1 224L153.8 224C186.9 166.6 249 128 320 128zM344 216C344 202.7 333.3 192 320 192C306.7 192 296 202.7 296 216L296 320C296 326.4 298.5 332.5 303 337L375 409C384.4 418.4 399.6 418.4 408.9 409C418.2 399.6 418.3 384.4 408.9 375.1L343.9 310.1L343.9 216z" />
                          </svg>
                        </button>
                        <span style={{ flex: '1' }} />
                        <button
                          onClick={v.toggleMute}
                          aria-label={v.muteLabel}
                          style={{
                            width: '44px',
                            height: '44px',
                            border: '0',
                            borderRadius: '9999px',
                            background: 'transparent',
                            color: 'var(--content-static-light)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                        >
                          {v.muted ? (
                            <>
                              <DS.Glyph name="Mute" size="24" />
                            </>
                          ) : null}
                          {v.unmuted ? (
                            <>
                              <DS.Glyph name="Volume" size="24" />
                            </>
                          ) : null}
                        </button>
                        <button
                          onClick={v.goHome}
                          aria-label="Fermer et revenir à l’accueil"
                          style={{
                            width: '44px',
                            height: '44px',
                            border: '0',
                            borderRadius: '9999px',
                            background: 'transparent',
                            color: 'var(--content-static-light)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                        >
                          <DS.Glyph name="Close" size="24" />
                        </button>
                      </div>
                      {v.sheet ? (
                        <>
                          <button
                            onClick={v.closeCats}
                            onPointerDown={v.stop}
                            onPointerUp={v.stop}
                            aria-label="Fermer le sommaire"
                            style={{
                              position: 'absolute',
                              inset: '0',
                              zIndex: '7',
                              border: '0',
                              padding: '0',
                              background: 'transparent',
                              cursor: 'default',
                            }}
                          />
                          <div
                            onPointerDown={v.stop}
                            onPointerUp={v.stop}
                            onWheel={v.stop}
                            className="lt-rail-in"
                            role="navigation"
                            aria-label="Toutes les vidéos, de la plus récente à la plus ancienne"
                            style={{
                              position: 'absolute',
                              zIndex: '8',
                              top: `${s(v.railTop)}px`,
                              left: '0',
                              bottom: `${s(v.railBot)}px`,
                              width: '156px',
                              display: 'flex',
                              flexDirection: 'column',
                              background:
                                'linear-gradient(90deg, color-mix(in srgb, var(--background-static-dark-raised) 80%, transparent) 0%, color-mix(in srgb, var(--background-static-dark-raised) 50%, transparent) 60%, transparent 100%)',
                            }}
                          >
                            <div
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                padding: '0 8px 8px 16px',
                                minHeight: '28px',
                              }}
                            >
                              <span
                                style={{
                                  fontSize: 'var(--text-xs-font-size)',
                                  lineHeight: 'var(--text-xs-line-height)',
                                  fontWeight: '700',
                                  letterSpacing: '.09em',
                                  textTransform: 'uppercase',
                                  whiteSpace: 'nowrap',
                                  color: 'var(--content-static-light)',
                                  opacity: '.78',
                                }}
                              >
                                En continu
                              </span>
                            </div>
                            <div
                              className="lt-railsc"
                              style={{
                                flex: '1',
                                minHeight: '0',
                                overflowY: 'auto',
                                overscrollBehavior: 'contain',
                                scrollbarWidth: 'none',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '14px',
                                padding: '10px 8px 10px 16px',
                                WebkitMaskImage: 'linear-gradient(180deg, transparent, #000 6%, #000 94%, transparent)',
                                maskImage: 'linear-gradient(180deg, transparent, #000 6%, #000 94%, transparent)',
                              }}
                            >
                              {(v.cats || []).map((c31, i31) => (
                                <Fragment key={i31}>
                                  {c31?.newDay ? (
                                    <>
                                      <span
                                        style={{
                                          flex: 'none',
                                          marginTop: '8px',
                                          paddingLeft: '2px',
                                          fontSize: 'var(--text-xs-font-size)',
                                          lineHeight: 'var(--text-xs-line-height)',
                                          fontWeight: '700',
                                          letterSpacing: '.1em',
                                          textTransform: 'uppercase',
                                          color: 'var(--content-static-light)',
                                          opacity: '.7',
                                        }}
                                      >
                                        {t(c31?.dayLabel)}
                                      </span>
                                    </>
                                  ) : null}
                                  <button
                                    onClick={c31?.pick}
                                    aria-label={c31?.aria}
                                    aria-current={c31?.current}
                                    title={c31?.name}
                                    style={{
                                      flex: 'none',
                                      display: 'flex',
                                      alignItems: 'center',
                                      gap: '10px',
                                      minHeight: '28px',
                                      padding: '0',
                                      border: '0',
                                      background: 'transparent',
                                      cursor: 'pointer',
                                      fontFamily: 'var(--font-sans)',
                                      textAlign: 'left',
                                    }}
                                  >
                                    <span
                                      style={{
                                        flex: 'none',
                                        display: 'block',
                                        width: `${s(c31?.tw)}`,
                                        height: `${s(c31?.th)}`,
                                        borderRadius: '2px',
                                        background: `${s(c31?.tc)}`,
                                        transition: 'height .2s ease',
                                      }}
                                    />
                                    <span
                                      style={{
                                        fontSize: `${s(c31?.fs)}`,
                                        lineHeight: '18px',
                                        fontWeight: `${s(c31?.fw)}`,
                                        letterSpacing: '.04em',
                                        color: `${s(c31?.fg)}`,
                                        background: `${s(c31?.bg)}`,
                                        borderRadius: '11px',
                                        padding: `${s(c31?.pad)}`,
                                        transition: 'all .2s ease',
                                        whiteSpace: 'nowrap',
                                      }}
                                    >
                                      {t(c31?.time)}
                                    </span>
                                  </button>
                                </Fragment>
                              ))}
                            </div>
                          </div>
                        </>
                      ) : null}
                    </div>
                  </>
                ) : null}
                {v.isHorizLand ? (
                  <>
                    <div
                      onPointerDown={v.onDown}
                      onPointerUp={v.onUp}
                      onWheel={v.onWheel}
                      className={v.hzOpen}
                      style={{
                        position: 'absolute',
                        inset: '0',
                        zIndex: '50',
                        touchAction: 'none',
                        userSelect: 'none',
                        background: 'var(--background-static-dark-raised)',
                        overflow: 'hidden',
                      }}
                    >
                      <div className={v.hzAnim} style={{ position: 'absolute', inset: '0' }}>
                        {v.hz?.isSprite ? (
                          <>
                            <div
                              style={{
                                position: 'absolute',
                                left: '0',
                                right: '0',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                aspectRatio: '16 / 9',
                                overflow: 'hidden',
                              }}
                            >
                              <div className="lt-kb" style={{ position: 'absolute', inset: '0' }}>
                                <img
                                  src={v.hz?.img}
                                  alt=""
                                  style={{
                                    position: 'absolute',
                                    width: '800%',
                                    height: '800%',
                                    maxWidth: 'none',
                                    left: `${s(v.hz?.sx)}`,
                                    top: `${s(v.hz?.sy)}`,
                                  }}
                                />
                              </div>
                            </div>
                          </>
                        ) : null}
                        {v.hz?.isImg ? (
                          <>
                            <img
                              src={v.hz?.img}
                              alt=""
                              className="lt-kb"
                              style={{
                                position: 'absolute',
                                inset: '0',
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                              }}
                            />
                          </>
                        ) : null}
                        {v.hz?.isGta ? (
                          <>
                            <video
                              data-hz="1"
                              src={v.hz?.clipH}
                              autoPlay
                              loop
                              playsInline
                              muted
                              preload="auto"
                              style={{
                                position: 'absolute',
                                inset: '0',
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                background: 'var(--background-static-dark-raised)',
                              }}
                            />
                          </>
                        ) : null}
                        {v.ad?.on ? (
                          <>
                            <div
                              role="region"
                              aria-label="Publicité"
                              style={{
                                position: 'absolute',
                                inset: '0',
                                overflow: 'hidden',
                                background: 'var(--background-static-dark-raised)',
                              }}
                            >
                              <img
                                src={v.ad?.img}
                                alt=""
                                className="lt-kb"
                                style={{
                                  position: 'absolute',
                                  inset: '0',
                                  width: '100%',
                                  height: '100%',
                                  objectFit: 'cover',
                                }}
                              />
                            </div>
                          </>
                        ) : null}
                      </div>
                      <div
                        aria-hidden="true"
                        style={{
                          position: 'absolute',
                          inset: '0',
                          background:
                            'linear-gradient(180deg, color-mix(in srgb, var(--background-static-dark-raised) 60%, transparent) 0%, transparent 30%, transparent 60%, color-mix(in srgb, var(--background-static-dark-raised) 90%, transparent) 100%)',
                        }}
                      />
                      {v.ad?.on ? (
                        <>
                          <div
                            style={{
                              position: 'absolute',
                              zIndex: '7',
                              top: '56px',
                              left: '56px',
                              right: '64px',
                              display: 'flex',
                              alignItems: 'flex-start',
                              gap: '10px',
                              color: 'var(--content-static-light)',
                            }}
                          >
                            <div
                              style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '6px' }}
                            >
                              <span
                                style={{
                                  alignSelf: 'flex-start',
                                  height: '22px',
                                  padding: '0 8px',
                                  borderRadius: '4px',
                                  background: 'var(--background-scrim)',
                                  fontSize: 'var(--text-xs-font-size)',
                                  lineHeight: 'var(--text-xs-line-height)',
                                  fontWeight: '700',
                                  letterSpacing: '.06em',
                                }}
                              >
                                PUBLICITÉ · {t(v.ad?.left)}
                              </span>
                              <span
                                style={{
                                  fontSize: 'var(--text-xs-font-size)',
                                  lineHeight: 'var(--text-xs-line-height)',
                                  fontWeight: '600',
                                  textShadow:
                                    '0 1px 2px color-mix(in srgb, var(--background-static-dark-raised) 60%, transparent)',
                                }}
                              >
                                {t(v.ad?.brand)}
                              </span>
                              <span
                                style={{
                                  fontFamily: 'var(--font-serif)',
                                  fontSize: 'var(--text-lg-font-size)',
                                  lineHeight: 'var(--text-lg-line-height)',
                                  fontWeight: '500',
                                  textShadow:
                                    '0 1px 3px color-mix(in srgb, var(--background-static-dark-raised) 60%, transparent)',
                                }}
                              >
                                {t(v.ad?.line)}
                              </span>
                              <div data-theme="dark" style={{ display: 'flex' }}>
                                <DS.Button variant="filled" size="sm">
                                  En savoir plus
                                </DS.Button>
                              </div>
                            </div>
                            <button
                              onClick={v.ad?.skip}
                              disabled={v.ad?.locked}
                              style={{
                                flex: 'none',
                                height: '36px',
                                padding: '0 12px',
                                border: '1px solid color-mix(in srgb, var(--content-static-light) 50%, transparent)',
                                borderRadius: '9999px',
                                background: 'var(--background-scrim)',
                                color: 'var(--content-static-light)',
                                fontFamily: 'var(--font-sans)',
                                fontSize: 'var(--text-sm-font-size)',
                                fontWeight: '500',
                                cursor: 'pointer',
                                whiteSpace: 'nowrap',
                                opacity: `${s(v.ad?.skipOpacity)}`,
                              }}
                            >
                              {t(v.ad?.skipLabel)}
                            </button>
                          </div>
                        </>
                      ) : null}
                      {v.hz?.hasSub ? (
                        <>
                          <span
                            style={{
                              position: 'absolute',
                              left: '50%',
                              transform: 'translateX(-50%)',
                              bottom: '120px',
                              maxWidth: '70%',
                              textAlign: 'center',
                              padding: '4px 12px',
                              borderRadius: '4px',
                              background: 'var(--background-scrim)',
                              color: 'var(--content-static-light)',
                              fontSize: 'var(--text-md-font-size)',
                              lineHeight: 'var(--text-md-line-height)',
                              fontWeight: '500',
                            }}
                          >
                            {t(v.hz?.sub)}
                          </span>
                        </>
                      ) : null}
                      <div
                        style={{
                          position: 'absolute',
                          right: '8px',
                          top: '50%',
                          transform: 'translateY(-50%)',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          gap: '12px',
                          color: 'var(--content-static-light)',
                        }}
                      >
                        <button
                          aria-label="Partager"
                          title="Partager"
                          style={{
                            width: '44px',
                            height: '44px',
                            padding: '0',
                            border: '0',
                            borderRadius: '9999px',
                            background: 'transparent',
                            color: 'var(--content-static-light)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                        >
                          <DS.Glyph name="Share" size="24" />
                        </button>
                        <button
                          aria-label="Regarder plus tard"
                          title="Regarder plus tard"
                          style={{
                            width: '44px',
                            height: '44px',
                            padding: '0',
                            border: '0',
                            borderRadius: '9999px',
                            background: 'transparent',
                            color: 'var(--content-static-light)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                        >
                          <DS.Glyph name="Save" size="24" />
                        </button>
                      </div>
                      <div
                        style={{
                          position: 'absolute',
                          left: '56px',
                          bottom: `${s(v.hzBtnB)}px`,
                          display: 'flex',
                          flexWrap: 'wrap',
                          gap: '8px',
                          transition: 'bottom .2s ease',
                        }}
                      >
                        <DS.Button variant="filled" size="sm" onClick={v.backToShort}>
                          Voir le format court · {t(v.hz?.shortDur)}
                        </DS.Button>
                        {v.hz?.hasLong ? (
                          <>
                            <span className="lt-lightbtn" style={{ display: 'flex' }}>
                              <DS.Button variant="secondary" size="sm" onClick={v.hz?.openLong}>
                                Grand format
                              </DS.Button>
                            </span>
                          </>
                        ) : null}
                        <span data-theme="dark" className="lt-lightbtn" style={{ display: 'flex' }}>
                          <DS.Button variant="secondary" size="sm" onClick={v.hz?.readArt}>
                            Lire l’article
                          </DS.Button>
                        </span>
                      </div>
                      <div
                        style={{
                          position: 'absolute',
                          left: '56px',
                          right: '56px',
                          bottom: '16px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                          color: 'var(--content-static-light)',
                          opacity: `${s(v.ctrlOp)}`,
                          transition: 'opacity .2s',
                          pointerEvents: `${s(v.ctrlPe)}`,
                        }}
                      >
                        <button
                          aria-label="Pause"
                          style={{
                            width: '44px',
                            height: '44px',
                            border: '0',
                            background: 'transparent',
                            color: 'var(--content-static-light)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <DS.Glyph name="Pause" size="24" />
                        </button>
                        <span style={{ fontSize: 'var(--text-xs-font-size)', fontWeight: '500', width: '40px' }}>
                          {t(v.hz?.elapsed)}
                        </span>
                        <div
                          aria-hidden="true"
                          style={{
                            flex: '1',
                            height: '4px',
                            borderRadius: '9999px',
                            background: 'color-mix(in srgb, var(--content-static-light) 30%, transparent)',
                          }}
                        >
                          <div
                            style={{
                              height: '4px',
                              borderRadius: '9999px',
                              width: `${s(v.hz?.pct)}`,
                              background: 'var(--background-primary-enable)',
                            }}
                          />
                        </div>
                        <span style={{ fontSize: 'var(--text-xs-font-size)', fontWeight: '500' }}>
                          {t(v.hz?.total)}
                        </span>
                        <span
                          style={{
                            height: '24px',
                            padding: '0 6px',
                            border: '1.5px solid currentColor',
                            borderRadius: '4px',
                            fontSize: 'var(--text-xs-font-size)',
                            fontWeight: '600',
                            display: 'flex',
                            alignItems: 'center',
                          }}
                        >
                          CC
                        </span>
                      </div>
                      <div
                        style={{
                          position: 'absolute',
                          zIndex: '5',
                          left: '48px',
                          right: '48px',
                          top: '12px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                        }}
                      >
                        <button
                          onClick={v.openCats}
                          aria-label="Toutes les vidéos, de la plus récente à la plus ancienne"
                          title="Toutes les vidéos"
                          style={{
                            width: '44px',
                            height: '44px',
                            border: '0',
                            borderRadius: '9999px',
                            background: 'transparent',
                            color: 'var(--content-static-light)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                        >
                          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 640 640" fill="currentColor">
                            <path d="M320 128C426 128 512 214 512 320C512 426 426 512 320 512C254.8 512 197.1 479.5 162.4 429.7C152.3 415.2 132.3 411.7 117.8 421.8C103.3 431.9 99.8 451.9 109.9 466.4C156.1 532.6 233 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C234.3 64 158.5 106.1 112 170.7L112 144C112 126.3 97.7 112 80 112C62.3 112 48 126.3 48 144L48 256C48 273.7 62.3 288 80 288L104.6 288C105.1 288 105.6 288 106.1 288L192.1 288C209.8 288 224.1 273.7 224.1 256C224.1 238.3 209.8 224 192.1 224L153.8 224C186.9 166.6 249 128 320 128zM344 216C344 202.7 333.3 192 320 192C306.7 192 296 202.7 296 216L296 320C296 326.4 298.5 332.5 303 337L375 409C384.4 418.4 399.6 418.4 408.9 409C418.2 399.6 418.3 384.4 408.9 375.1L343.9 310.1L343.9 216z" />
                          </svg>
                        </button>
                        <span style={{ flex: '1' }} />
                        <button
                          onClick={v.toggleMute}
                          aria-label={v.muteLabel}
                          style={{
                            width: '44px',
                            height: '44px',
                            border: '0',
                            borderRadius: '9999px',
                            background: 'transparent',
                            color: 'var(--content-static-light)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                        >
                          {v.muted ? (
                            <>
                              <DS.Glyph name="Mute" size="24" />
                            </>
                          ) : null}
                          {v.unmuted ? (
                            <>
                              <DS.Glyph name="Volume" size="24" />
                            </>
                          ) : null}
                        </button>
                        <button
                          onClick={v.goHome}
                          aria-label="Fermer et revenir à l’accueil"
                          style={{
                            width: '44px',
                            height: '44px',
                            border: '0',
                            borderRadius: '9999px',
                            background: 'transparent',
                            color: 'var(--content-static-light)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                        >
                          <DS.Glyph name="Close" size="24" />
                        </button>
                      </div>
                      {v.sheet ? (
                        <>
                          <button
                            onClick={v.closeCats}
                            onPointerDown={v.stop}
                            onPointerUp={v.stop}
                            aria-label="Fermer le sommaire"
                            style={{
                              position: 'absolute',
                              inset: '0',
                              zIndex: '7',
                              border: '0',
                              padding: '0',
                              background: 'transparent',
                              cursor: 'default',
                            }}
                          />
                          <div
                            onPointerDown={v.stop}
                            onPointerUp={v.stop}
                            onWheel={v.stop}
                            className="lt-rail-in"
                            role="navigation"
                            aria-label="Toutes les vidéos, de la plus récente à la plus ancienne"
                            style={{
                              position: 'absolute',
                              zIndex: '8',
                              top: `${s(v.railTop)}px`,
                              left: '0',
                              bottom: `${s(v.railBot)}px`,
                              width: '156px',
                              display: 'flex',
                              flexDirection: 'column',
                              background:
                                'linear-gradient(90deg, color-mix(in srgb, var(--background-static-dark-raised) 80%, transparent) 0%, color-mix(in srgb, var(--background-static-dark-raised) 50%, transparent) 60%, transparent 100%)',
                            }}
                          >
                            <div
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                padding: '0 8px 8px 16px',
                                minHeight: '28px',
                              }}
                            >
                              <span
                                style={{
                                  fontSize: 'var(--text-xs-font-size)',
                                  lineHeight: 'var(--text-xs-line-height)',
                                  fontWeight: '700',
                                  letterSpacing: '.09em',
                                  textTransform: 'uppercase',
                                  whiteSpace: 'nowrap',
                                  color: 'var(--content-static-light)',
                                  opacity: '.78',
                                }}
                              >
                                En continu
                              </span>
                            </div>
                            <div
                              className="lt-railsc"
                              style={{
                                flex: '1',
                                minHeight: '0',
                                overflowY: 'auto',
                                overscrollBehavior: 'contain',
                                scrollbarWidth: 'none',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '14px',
                                padding: '10px 8px 10px 16px',
                                WebkitMaskImage: 'linear-gradient(180deg, transparent, #000 6%, #000 94%, transparent)',
                                maskImage: 'linear-gradient(180deg, transparent, #000 6%, #000 94%, transparent)',
                              }}
                            >
                              {(v.cats || []).map((c32, i32) => (
                                <Fragment key={i32}>
                                  {c32?.newDay ? (
                                    <>
                                      <span
                                        style={{
                                          flex: 'none',
                                          marginTop: '8px',
                                          paddingLeft: '2px',
                                          fontSize: 'var(--text-xs-font-size)',
                                          lineHeight: 'var(--text-xs-line-height)',
                                          fontWeight: '700',
                                          letterSpacing: '.1em',
                                          textTransform: 'uppercase',
                                          color: 'var(--content-static-light)',
                                          opacity: '.7',
                                        }}
                                      >
                                        {t(c32?.dayLabel)}
                                      </span>
                                    </>
                                  ) : null}
                                  <button
                                    onClick={c32?.pick}
                                    aria-label={c32?.aria}
                                    aria-current={c32?.current}
                                    title={c32?.name}
                                    style={{
                                      flex: 'none',
                                      display: 'flex',
                                      alignItems: 'center',
                                      gap: '10px',
                                      minHeight: '28px',
                                      padding: '0',
                                      border: '0',
                                      background: 'transparent',
                                      cursor: 'pointer',
                                      fontFamily: 'var(--font-sans)',
                                      textAlign: 'left',
                                    }}
                                  >
                                    <span
                                      style={{
                                        flex: 'none',
                                        display: 'block',
                                        width: `${s(c32?.tw)}`,
                                        height: `${s(c32?.th)}`,
                                        borderRadius: '2px',
                                        background: `${s(c32?.tc)}`,
                                        transition: 'height .2s ease',
                                      }}
                                    />
                                    <span
                                      style={{
                                        fontSize: `${s(c32?.fs)}`,
                                        lineHeight: '18px',
                                        fontWeight: `${s(c32?.fw)}`,
                                        letterSpacing: '.04em',
                                        color: `${s(c32?.fg)}`,
                                        background: `${s(c32?.bg)}`,
                                        borderRadius: '11px',
                                        padding: `${s(c32?.pad)}`,
                                        transition: 'all .2s ease',
                                        whiteSpace: 'nowrap',
                                      }}
                                    >
                                      {t(c32?.time)}
                                    </span>
                                  </button>
                                </Fragment>
                              ))}
                            </div>
                          </div>
                        </>
                      ) : null}
                    </div>
                  </>
                ) : null}
                {v.isLongLandscape ? (
                  <>
                    <div
                      style={{
                        position: 'relative',
                        flex: '1',
                        background: 'var(--background-static-dark-raised)',
                        overflow: 'hidden',
                      }}
                    >
                      <img
                        src={v.long?.img}
                        alt=""
                        className="lt-kb"
                        style={{ position: 'absolute', inset: '0', width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                      {v.longHasClip ? (
                        <>
                          <video
                            data-hz="1"
                            src={v.longClip}
                            autoPlay
                            loop
                            playsInline
                            muted
                            preload="auto"
                            style={{
                              position: 'absolute',
                              inset: '0',
                              width: '100%',
                              height: '100%',
                              objectFit: 'cover',
                              background: 'var(--background-static-dark-raised)',
                            }}
                          />
                        </>
                      ) : null}
                      <div
                        aria-hidden="true"
                        style={{
                          position: 'absolute',
                          inset: '0',
                          background:
                            'linear-gradient(180deg, color-mix(in srgb, var(--background-static-dark-raised) 60%, transparent) 0%, transparent 30%, transparent 60%, color-mix(in srgb, var(--background-static-dark-raised) 90%, transparent) 100%)',
                        }}
                      />
                      <div
                        style={{
                          position: 'absolute',
                          right: '8px',
                          top: '50%',
                          transform: 'translateY(-50%)',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          gap: '12px',
                          color: 'var(--content-static-light)',
                        }}
                      >
                        <button
                          aria-label="Partager"
                          title="Partager"
                          style={{
                            width: '44px',
                            height: '44px',
                            padding: '0',
                            border: '0',
                            borderRadius: '9999px',
                            background: 'transparent',
                            color: 'var(--content-static-light)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                        >
                          <DS.Glyph name="Share" size="24" />
                        </button>
                        <button
                          aria-label="Regarder plus tard"
                          title="Regarder plus tard"
                          style={{
                            width: '44px',
                            height: '44px',
                            padding: '0',
                            border: '0',
                            borderRadius: '9999px',
                            background: 'transparent',
                            color: 'var(--content-static-light)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                        >
                          <DS.Glyph name="Save" size="24" />
                        </button>
                      </div>
                      <div
                        style={{
                          position: 'absolute',
                          left: '56px',
                          right: '56px',
                          top: '16px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          color: 'var(--content-static-light)',
                        }}
                      >
                        <div style={{ flex: '1', display: 'flex', flexDirection: 'column' }}>
                          <span
                            style={{
                              fontSize: 'var(--text-xs-font-size)',
                              lineHeight: 'var(--text-xs-line-height)',
                              fontWeight: '600',
                              letterSpacing: '.04em',
                            }}
                          >
                            GRAND FORMAT · {t(v.long?.rub)}
                          </span>
                          <span
                            style={{
                              fontFamily: 'var(--font-serif)',
                              fontSize: 'var(--text-xl-font-size)',
                              lineHeight: 'var(--text-xl-line-height)',
                              fontWeight: '500',
                            }}
                          >
                            {t(v.long?.title)}
                          </span>
                        </div>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button
                            onClick={v.longReadArt}
                            style={{
                              height: '36px',
                              padding: '0 14px',
                              border: '0',
                              borderRadius: '9999px',
                              background: 'var(--background-base-enable)',
                              color: 'var(--content-base-enable)',
                              fontFamily: 'var(--font-sans)',
                              fontSize: 'var(--text-sm-font-size)',
                              fontWeight: '500',
                              cursor: 'pointer',
                            }}
                          >
                            Lire l’article
                          </button>
                          <button
                            data-unrot="1"
                            onClick={v.unrotate}
                            style={{
                              height: '36px',
                              padding: '0 14px',
                              border: '0',
                              borderRadius: '9999px',
                              background: 'var(--background-scrim)',
                              color: 'var(--content-static-light)',
                              fontFamily: 'var(--font-sans)',
                              fontSize: 'var(--text-sm-font-size)',
                              fontWeight: '500',
                              cursor: 'pointer',
                            }}
                          >
                            Revenir en portrait
                          </button>
                        </div>
                      </div>
                      {v.longHasSub ? (
                        <>
                          <span
                            style={{
                              position: 'absolute',
                              left: '50%',
                              transform: 'translateX(-50%)',
                              bottom: '76px',
                              padding: '4px 12px',
                              borderRadius: '4px',
                              background: 'var(--background-scrim)',
                              color: 'var(--content-static-light)',
                              fontSize: 'var(--text-lg-font-size)',
                              lineHeight: 'var(--text-lg-line-height)',
                              fontWeight: '500',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {t(v.longSub)}
                          </span>
                        </>
                      ) : null}
                      <div
                        style={{
                          position: 'absolute',
                          left: '56px',
                          right: '56px',
                          bottom: '16px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                          color: 'var(--content-static-light)',
                        }}
                      >
                        <button
                          aria-label="Pause"
                          style={{
                            width: '44px',
                            height: '44px',
                            border: '0',
                            background: 'transparent',
                            color: 'var(--content-static-light)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <DS.Glyph name="Pause" size="24" />
                        </button>
                        <span style={{ fontSize: 'var(--text-xs-font-size)', fontWeight: '500', width: '40px' }}>
                          {t(v.longElapsed)}
                        </span>
                        <div
                          data-scrub="1"
                          data-long="1"
                          role="slider"
                          aria-label="Progression du grand format"
                          className="lt-segbar"
                          style={{
                            position: 'relative',
                            flex: '1',
                            height: '36px',
                            display: 'flex',
                            gap: '3px',
                            alignItems: 'center',
                          }}
                        >
                          <span
                            aria-hidden="true"
                            style={{
                              position: 'absolute',
                              zIndex: '2',
                              top: '50%',
                              left: `${s(v.longPct)}`,
                              width: '16px',
                              height: '16px',
                              margin: '-8px 0 0 -8px',
                              borderRadius: '50%',
                              background: 'var(--content-static-light)',
                              boxShadow:
                                '0 1px 3px color-mix(in srgb, var(--background-static-dark-raised) 40%, transparent)',
                              pointerEvents: 'none',
                            }}
                          />
                          <span
                            style={{
                              position: 'absolute',
                              left: '0',
                              bottom: '30px',
                              fontSize: 'var(--text-sm-font-size)',
                              fontWeight: '500',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {t(v.longCurCh)}
                          </span>
                          {(v.longChaps || []).map((ch33, i33) => (
                            <Fragment key={i33}>
                              <button
                                onClick={ch33?.go}
                                aria-label={ch33?.aria}
                                title={ch33?.label}
                                style={{
                                  flex: `${s(ch33?.grow)} 1 0`,
                                  height: '24px',
                                  padding: '0',
                                  border: '0',
                                  background: 'transparent',
                                  display: 'flex',
                                  alignItems: 'center',
                                  cursor: 'pointer',
                                }}
                              >
                                <span
                                  className="lt-seg"
                                  style={{
                                    display: 'block',
                                    width: '100%',
                                    borderRadius: '3px',
                                    overflow: 'hidden',
                                    background: 'color-mix(in srgb, var(--content-static-light) 30%, transparent)',
                                  }}
                                >
                                  <span
                                    style={{
                                      display: 'block',
                                      height: '100%',
                                      width: `${s(ch33?.fill)}`,
                                      background: 'var(--content-static-light)',
                                    }}
                                  />
                                </span>
                              </button>
                            </Fragment>
                          ))}
                        </div>
                        <span style={{ fontSize: 'var(--text-xs-font-size)', fontWeight: '500' }}>
                          {t(v.long?.total)}
                        </span>
                        <button
                          onClick={v.toggleMute}
                          aria-label={v.muteLabel}
                          style={{
                            width: '44px',
                            height: '44px',
                            border: '0',
                            background: 'transparent',
                            color: 'var(--content-static-light)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                        >
                          {v.muted ? (
                            <>
                              <DS.Glyph name="Mute" size="24" />
                            </>
                          ) : null}
                          {v.unmuted ? (
                            <>
                              <DS.Glyph name="Volume" size="24" />
                            </>
                          ) : null}
                        </button>
                        <span
                          style={{
                            height: '24px',
                            padding: '0 6px',
                            border: '1.5px solid currentColor',
                            borderRadius: '4px',
                            fontSize: 'var(--text-xs-font-size)',
                            fontWeight: '600',
                            display: 'flex',
                            alignItems: 'center',
                          }}
                        >
                          CC
                        </span>
                      </div>
                    </div>
                  </>
                ) : null}
                {v.isCatalog ? (
                  <>
                    <div
                      style={{
                        flex: '1',
                        minHeight: '0',
                        overflowY: 'auto',
                        scrollbarWidth: 'none',
                        background: 'var(--background-page-base)',
                        paddingTop: '54px',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '8px 8px 8px 16px' }}>
                        <h1
                          style={{
                            flex: '1',
                            margin: '0',
                            fontSize: 'var(--text-3xl-font-size)',
                            lineHeight: 'var(--text-3xl-line-height)',
                            fontWeight: '500',
                          }}
                        >
                          Vidéos
                        </h1>
                        <button
                          onClick={v.goVideoTab}
                          style={{
                            height: '44px',
                            padding: '0 12px',
                            border: '0',
                            background: 'transparent',
                            fontFamily: 'var(--font-sans)',
                            fontSize: 'var(--text-sm-font-size)',
                            fontWeight: '500',
                            color: 'var(--content-base-enable)',
                            textDecoration: 'underline',
                            cursor: 'pointer',
                          }}
                        >
                          Vidéo du jour
                        </button>
                      </div>
                      <p
                        style={{
                          margin: '0',
                          padding: '0 16px 8px',
                          fontSize: 'var(--text-sm-font-size)',
                          lineHeight: 'var(--text-sm-line-height)',
                          color: 'var(--content-secondary-enable)',
                        }}
                      >
                        Classées par format
                      </p>
                      {(v.catalog || []).map((sec34, i34) => (
                        <Fragment key={i34}>
                          <section
                            style={{ display: 'flex', flexDirection: 'column', gap: '12px', padding: '16px 0 8px' }}
                          >
                            <div
                              style={{
                                margin: '0 16px',
                                paddingTop: '8px',
                                borderTop: '1px solid var(--border-base-enable)',
                                display: 'flex',
                                alignItems: 'baseline',
                                justifyContent: 'space-between',
                              }}
                            >
                              <h2
                                style={{
                                  margin: '0',
                                  fontSize: 'var(--text-xl-font-size)',
                                  lineHeight: 'var(--text-xl-line-height)',
                                  fontWeight: '500',
                                }}
                              >
                                {t(sec34?.name)}
                              </h2>
                              <span
                                style={{
                                  fontSize: 'var(--text-xs-font-size)',
                                  lineHeight: 'var(--text-xs-line-height)',
                                  color: 'var(--content-secondary-enable)',
                                }}
                              >
                                {t(sec34?.hint)}
                              </span>
                            </div>
                            <div
                              style={{
                                display: 'flex',
                                gap: '12px',
                                overflowX: 'auto',
                                padding: '0 16px',
                                scrollbarWidth: 'none',
                              }}
                            >
                              {(sec34?.items || []).map((it35, i35) => (
                                <Fragment key={i35}>
                                  <button
                                    onClick={it35?.open}
                                    style={{
                                      flex: 'none',
                                      width: `${s(sec34?.w)}px`,
                                      padding: '0',
                                      border: '0',
                                      background: 'transparent',
                                      textAlign: 'left',
                                      display: 'flex',
                                      flexDirection: 'column',
                                      gap: '6px',
                                      cursor: 'pointer',
                                      color: 'var(--content-base-enable)',
                                    }}
                                  >
                                    <span
                                      style={{
                                        position: 'relative',
                                        display: 'block',
                                        width: `${s(sec34?.w)}px`,
                                        height: `${s(sec34?.h)}px`,
                                        borderRadius: '6px',
                                        overflow: 'hidden',
                                      }}
                                    >
                                      <img
                                        src={it35?.img}
                                        alt=""
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                      />
                                      <span
                                        style={{
                                          position: 'absolute',
                                          left: '6px',
                                          bottom: '6px',
                                          height: '22px',
                                          padding: '0 8px 0 4px',
                                          borderRadius: '9999px',
                                          background: 'var(--background-scrim)',
                                          color: 'var(--content-static-light)',
                                          fontFamily: 'var(--font-sans)',
                                          fontSize: 'var(--text-xs-font-size)',
                                          fontWeight: '500',
                                          display: 'flex',
                                          alignItems: 'center',
                                          gap: '2px',
                                        }}
                                      >
                                        <DS.Glyph name="Play" size="14" />
                                        {t(it35?.dur)}
                                      </span>
                                    </span>
                                    <span
                                      style={{
                                        fontFamily: 'var(--font-serif)',
                                        fontSize: 'var(--text-md-font-size)',
                                        lineHeight: 'var(--text-md-line-height)',
                                        fontWeight: '500',
                                      }}
                                    >
                                      {t(it35?.title)}
                                    </span>
                                  </button>
                                </Fragment>
                              ))}
                            </div>
                          </section>
                        </Fragment>
                      ))}
                      <div style={{ height: '16px' }} />
                    </div>
                  </>
                ) : null}
                {v.isPush ? (
                  <>
                    <div
                      style={{
                        position: 'relative',
                        flex: '1',
                        overflow: 'hidden',
                        background: 'var(--background-static-dark-raised)',
                      }}
                    >
                      <img
                        src="/media/fab4ded07030c93dc6efd6ef2bfded0a.jpg"
                        alt=""
                        style={{
                          position: 'absolute',
                          inset: '0',
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          filter: 'blur(2px) brightness(.8)',
                        }}
                      />
                      <div
                        style={{
                          position: 'absolute',
                          left: '0',
                          right: '0',
                          top: '96px',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          color: 'var(--content-static-light)',
                        }}
                      >
                        <span
                          style={{
                            fontSize: 'var(--text-lg-font-size)',
                            lineHeight: 'var(--text-lg-line-height)',
                            fontWeight: '500',
                          }}
                        >
                          mardi 17 novembre
                        </span>
                        <span style={{ fontSize: '88px', lineHeight: '92px', fontWeight: '600' }}>16:04</span>
                      </div>
                      <button
                        onClick={v.openPush}
                        aria-label="Ouvrir la notification vidéo du Temps"
                        style={{
                          position: 'absolute',
                          left: '10px',
                          right: '10px',
                          top: '300px',
                          padding: '14px',
                          border: '0',
                          borderRadius: '24px',
                          background: 'var(--background-overlay-white)',
                          backdropFilter: 'blur(24px)',
                          WebkitBackdropFilter: 'blur(24px)',
                          textAlign: 'left',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '10px',
                          cursor: 'pointer',
                          color: 'var(--content-base-enable)',
                          fontFamily: 'var(--font-sans)',
                        }}
                      >
                        <span style={{ display: 'flex', alignItems: 'center', gap: '8px', width: '100%' }}>
                          <span
                            style={{
                              width: '22px',
                              height: '22px',
                              borderRadius: '6px',
                              background: 'var(--background-primary-enable)',
                              color: 'var(--content-static-light)',
                              fontFamily: 'var(--font-serif)',
                              fontSize: 'var(--text-md-font-size)',
                              fontWeight: '700',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            T
                          </span>
                          <span
                            style={{
                              flex: '1',
                              fontSize: 'var(--text-xs-font-size)',
                              fontWeight: '600',
                              letterSpacing: '.04em',
                            }}
                          >
                            LE TEMPS
                          </span>
                          <span
                            style={{ fontSize: 'var(--text-xs-font-size)', color: 'var(--content-secondary-enable)' }}
                          >
                            maintenant
                          </span>
                        </span>
                        <span style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                          <span
                            style={{
                              fontSize: 'var(--text-md-font-size)',
                              lineHeight: 'var(--text-md-line-height)',
                              fontWeight: '600',
                            }}
                          >
                            Vidéo · Genève internationale
                          </span>
                          <span
                            style={{ fontSize: 'var(--text-sm-font-size)', lineHeight: 'var(--text-sm-line-height)' }}
                          >
                            Budgets en baisse : comment les organisations internationales se réorganisent. En 1 minute,
                            sous-titrée.
                          </span>
                        </span>
                        <span
                          style={{
                            position: 'relative',
                            display: 'block',
                            width: '100%',
                            aspectRatio: '16 / 9',
                            borderRadius: '12px',
                            overflow: 'hidden',
                          }}
                        >
                          <img
                            src="/media/fab4ded07030c93dc6efd6ef2bfded0a.jpg"
                            alt=""
                            className="lt-kb"
                            style={{
                              position: 'absolute',
                              inset: '0',
                              width: '100%',
                              height: '100%',
                              objectFit: 'cover',
                            }}
                          />
                          <span
                            style={{
                              position: 'absolute',
                              left: '8px',
                              bottom: '8px',
                              height: '26px',
                              padding: '0 10px 0 6px',
                              borderRadius: '9999px',
                              background: 'var(--background-scrim)',
                              color: 'var(--content-static-light)',
                              fontSize: 'var(--text-xs-font-size)',
                              fontWeight: '500',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '4px',
                            }}
                          >
                            <DS.Glyph name="Play" size="16" />
                            1:04
                          </span>
                        </span>
                      </button>
                      <span
                        style={{
                          position: 'absolute',
                          left: '0',
                          right: '0',
                          bottom: '40px',
                          textAlign: 'center',
                          fontSize: 'var(--text-sm-font-size)',
                          fontWeight: '500',
                          color: 'var(--content-static-light)',
                        }}
                      >
                        Touchez la notification pour ouvrir la vidéo
                      </span>
                    </div>
                  </>
                ) : null}
              </div>
              {v.showNav ? (
                <>
                  <div
                    data-theme={v.navTheme}
                    style={{
                      position: 'relative',
                      zIndex: '20',
                      flex: 'none',
                      background: 'var(--background-page-base)',
                      borderTop: '1px solid var(--border-secondary-enable)',
                    }}
                  >
                    <div style={{ display: 'flex', padding: '2px 0' }}>
                      {(v.tabs || []).map((t36, i36) => (
                        <Fragment key={i36}>
                          <button
                            onClick={t36?.go}
                            aria-current={t36?.current}
                            style={{
                              flex: '1',
                              border: '0',
                              background: 'transparent',
                              padding: '8px 0 6px',
                              cursor: 'pointer',
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'center',
                              gap: '4px',
                              color: 'var(--content-base-enable)',
                              fontFamily: 'var(--font-sans)',
                            }}
                          >
                            <span style={css(t36?.pill)}>
                              {t36?.isVideo ? (
                                <>
                                  <svg
                                    aria-hidden="true"
                                    width="24"
                                    height="24"
                                    viewBox="0 0 21 20"
                                    fill="currentColor"
                                  >
                                    <path d="M2.25 4.9375C1.93359 4.9375 1.6875 5.21875 1.6875 5.5V14.5C1.6875 14.8164 1.93359 15.0625 2.25 15.0625H11.25C11.5312 15.0625 11.8125 14.8164 11.8125 14.5V5.5C11.8125 5.21875 11.5312 4.9375 11.25 4.9375H2.25ZM0 5.5C0 4.26953 0.984375 3.25 2.25 3.25H11.25C12.4805 3.25 13.5 4.26953 13.5 5.5V14.5C13.5 15.7656 12.4805 16.75 11.25 16.75H2.25C0.984375 16.75 0 15.7656 0 14.5V5.5ZM18.5625 13.7969V6.23828L14.625 7.99609V6.16797L18.2812 4.51562C18.457 4.44531 18.6328 4.375 18.8438 4.375C19.6172 4.375 20.25 5.00781 20.25 5.78125V14.2539C20.25 15.0273 19.6172 15.625 18.8438 15.625C18.6328 15.625 18.457 15.5898 18.2812 15.5195L14.625 13.8672V12.0039L18.5625 13.7969Z" />
                                  </svg>
                                </>
                              ) : null}
                              {t36?.isGlyph ? (
                                <>
                                  <DS.Glyph name={t36?.icon} size="24" />
                                </>
                              ) : null}
                            </span>
                            <span style={css(t36?.labelStyle)}>{t(t36?.label)}</span>
                          </button>
                        </Fragment>
                      ))}
                    </div>
                    <div style={{ height: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <span
                        style={{
                          width: '134px',
                          height: '5px',
                          borderRadius: '3px',
                          background: 'var(--content-base-enable)',
                          opacity: '.35',
                        }}
                      />
                    </div>
                  </div>
                </>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
