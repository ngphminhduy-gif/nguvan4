import React from 'react';
import { motion } from 'framer-motion';
import { BronzeDrumHero } from './Decor';
import { MOTION_TOKENS } from '../styles/motionTokens';
import type { FormattedFieldValue, SlideDefinition, SlideOverridePatch } from '../types/survey';

const INTRO_EASE = MOTION_TOKENS.ease;

type RenderEditableFn = (
  fieldKey: string,
  value: string,
  maxLength: number,
  onCommit: (plain: string, fmt: FormattedFieldValue) => void,
  opts?: {
    dark?: boolean;
    singleLine?: boolean;
    allowFormat?: boolean;
    className?: string;
    placeholder?: string;
    ariaLabel?: string;
    children?: React.ReactNode;
  }
) => React.ReactNode;

export interface OpeningVideoSlideProps {
  def: SlideDefinition;
  isActiveSlide: boolean;
  isEditing: boolean;
  reduceMotion: boolean;
  titleMaxLen: number;
  subtitleMaxLen: number;
  sealMaxLen: number;
  renderEditable: RenderEditableFn;
  commitField: (
    field: keyof SlideOverridePatch,
    plainText: string,
    nextFmt: FormattedFieldValue,
    fmtKey?: string
  ) => void;
}

export const OpeningVideoSlide: React.FC<OpeningVideoSlideProps> = ({
  def,
  isActiveSlide,
  isEditing,
  reduceMotion,
  titleMaxLen,
  subtitleMaxLen,
  sealMaxLen,
  renderEditable,
  commitField
}) => {
  const shouldAnimate = Boolean(!reduceMotion && !isEditing);
  const ambientActive = Boolean(!reduceMotion && isActiveSlide && !isEditing);

  return (
    <div
      data-testid="opening-video-slide"
      className="relative h-full w-full overflow-hidden text-[#F6EEDC]"
    >
      {/* Trống đồng vàng đồng cỡ lớn phía sau (mờ 9%, xoay rất chậm) */}
      <div
        className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center opacity-[0.09]"
        aria-hidden="true"
      >
        <BronzeDrumHero
          className="h-[1040px] w-[1040px]"
          spin={!reduceMotion}
          spinDurationSec={120}
          pauseSpin={!ambientActive}
        />
      </div>

      {/* Bố cục chính 1920×1080 */}
      <div className="relative z-10 flex h-full w-full flex-col justify-between px-[80px] pt-[46px] pb-[48px]">
        {/* Góc trên trái: con dấu nhỏ "MỞ ĐẦU" cùng kiểu dấu "MỞ ĐỀ" ở bìa */}
        <div className="flex shrink-0 items-center gap-4 self-start">
          <svg
            viewBox="0 0 110 48"
            className="h-10 w-[92px] shrink-0"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M 4 8 L 94 8 L 106 24 L 94 40 L 4 40 Z"
              fill="#B3261E"
              stroke="#C8963E"
              strokeWidth="2.5"
            />
            <path
              d="M 10 13 L 90 13 M 10 35 L 90 35"
              stroke="#C8963E"
              strokeWidth="1.2"
              strokeOpacity="0.8"
            />
            <polygon
              points="52,12 55.5,20.5 64,20.5 57.5,25.5 60,34 52,29 44,34 46.5,25.5 40,20.5 48.5,20.5"
              fill="#F6EEDC"
              stroke="#C8963E"
              strokeWidth="1"
            />
          </svg>

          <div className="inline-flex items-center border-2 border-[#E04F45] bg-[#B3261E]/22 px-4 py-1 text-[#FFD9D6] shadow-xs">
            <span className="font-display text-[28px] leading-tight font-extrabold tracking-wider">
              {renderEditable(
                'sealLabel',
                def.sealLabel,
                sealMaxLen,
                (p, f) => commitField('sealLabel', p, f),
                { dark: true, singleLine: true, allowFormat: false, ariaLabel: 'Nhãn con dấu Slide Mở đầu' }
              )}
            </span>
          </div>
        </div>

        {/* Giữa slide: Khung video 16:9 (~1280×720), bo góc 24px, viền #C8963E draw-on + quầng sáng mềm */}
        <div className="my-auto flex items-center justify-center self-center">
          <div
            data-testid="opening-video-frame"
            style={{
              background:
                'radial-gradient(circle at center, rgba(200,150,62,0.09) 0%, rgba(23,19,16,0.96) 70%, #14100E 100%)',
              boxShadow:
                '0 0 68px rgba(200,150,62,0.18), 0 24px 60px rgba(0,0,0,0.48), inset 0 0 40px rgba(200,150,62,0.05)'
            }}
            className="relative flex h-[720px] w-[1280px] shrink-0 items-center justify-center overflow-hidden rounded-[24px] border border-[#C8963E]/25"
          >
            {/* Viền vàng đồng #C8963E vẽ dần (draw-on 800ms) */}
            <svg
              viewBox="0 0 1280 720"
              className="pointer-events-none absolute inset-0 h-full w-full"
              fill="none"
              aria-hidden="true"
            >
              <motion.rect
                x="2"
                y="2"
                width="1276"
                height="716"
                rx="24"
                stroke="#C8963E"
                strokeWidth="3.5"
                initial={shouldAnimate ? { pathLength: 0, opacity: 0.35 } : { pathLength: 1, opacity: 1 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={
                  shouldAnimate
                    ? {
                        pathLength: { duration: 0.8, ease: INTRO_EASE },
                        opacity: { duration: 0.3, ease: INTRO_EASE }
                      }
                    : { duration: 0 }
                }
              />
            </svg>

            {/* Nội dung bên trong khung chờ: scale 0.96 -> 1 + opacity */}
            <motion.div
              initial={shouldAnimate ? { scale: 0.96, opacity: 0 } : false}
              animate={{ scale: 1, opacity: 1 }}
              transition={
                shouldAnimate
                  ? { delay: 0.35, duration: 0.45, ease: INTRO_EASE }
                  : { duration: 0 }
              }
              style={{ willChange: shouldAnimate ? 'transform, opacity' : undefined }}
              className="relative z-10 flex flex-col items-center justify-center px-12 text-center"
            >
              <div
                className={`flex h-[132px] w-[132px] items-center justify-center rounded-full border-2 border-[#C8963E]/80 bg-[#C8963E]/12 shadow-[0_0_40px_rgba(200,150,62,0.22)] ${
                  !reduceMotion ? 'animate-intro-play-breathe' : ''
                }`}
                style={
                  !reduceMotion
                    ? { animationPlayState: ambientActive ? 'running' : 'paused' }
                    : undefined
                }
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 64 64"
                  className="ml-2 h-[64px] w-[64px] text-[#C8963E]"
                  fill="currentColor"
                >
                  <path d="M18 13.5C18 11.4 20.3 10.1 22.1 11.2L51.5 29.7C53.2 30.8 53.2 33.2 51.5 34.3L22.1 52.8C20.3 53.9 18 52.6 18 50.5V13.5Z" />
                </svg>
              </div>

              <div className="font-display mt-7 text-[48px] leading-tight font-bold tracking-wide text-[#F6EEDC]">
                {renderEditable(
                  'title',
                  def.title,
                  titleMaxLen,
                  (p, f) => commitField('title', p, f),
                  { dark: true, singleLine: true, ariaLabel: 'Tiêu đề khung video mở đầu' }
                )}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Dòng dưới khung >= 30px */}
        <div className="shrink-0 self-center text-center text-[32px] leading-snug font-semibold tracking-wide text-[#F6EEDC]/90">
          {renderEditable(
            'subtitle',
            def.subtitle ?? '',
            subtitleMaxLen,
            (p, f) => commitField('subtitle', p, f),
            { dark: true, singleLine: true, ariaLabel: 'Thông tin tiết học Slide Mở đầu' }
          )}
        </div>
      </div>
    </div>
  );
};
