/**
 * @file pages/spaces/experience.jsx
 * @description ④ 品牌空间·最佳体验（ROADSHOW 与 STAN EVENT 线下活动预约）。
 */

import { Link } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowRight, Calendar, Check, ChevronLeft, MapPin } from 'lucide-react';
import {
  bookExperienceEvent,
  selectExperienceSlot,
} from '../../actions/spaces/experience.js';
import { completeSpace, pushNotification } from '../../actions/app.js';
import { EXPERIENCE_EVENTS } from '../../data/oriHubData.js';
import { selectCompletedSpaces } from '../../selectors.js';

export default function ExperienceSpacePage() {
  const dispatch = useDispatch();
  const { bookedEventIds, selectedSlots } = useSelector((state) => state.spaceExperience);
  const done = useSelector(selectCompletedSpaces).includes('experience');

  const handleBook = (ev) => {
    dispatch(bookExperienceEvent(ev.id));
    if (!done) {
      dispatch(completeSpace({ spaceId: 'experience', reward: 5 }));
    }
    dispatch(
      pushNotification({
        title: '预约成功',
        message: `已预约 ${ev.title}（${selectedSlots[ev.id] || ev.slots[0]}）`,
        tone: 'success',
      })
    );
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 flex flex-col">
      <header className="h-14 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 px-4 sm:px-6">
        <div className="max-w-4xl h-full mx-auto flex items-center justify-between">
          <Link to="/spaces" className="inline-flex items-center gap-1 text-sm text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white min-h-[44px]">
            <ChevronLeft className="w-4 h-4" />
            返回
          </Link>
          <span className="text-sm font-semibold">最佳体验</span>
          <span className="text-xs text-neutral-500">{done ? '已打卡' : '+5 币'}</span>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">线下活动预约</h1>
          <p className="text-sm text-neutral-500 mt-1">
            选择感兴趣的巡展场次与时段，完成后即可获得体验确认
          </p>
        </div>

        <div className="space-y-6">
          {EXPERIENCE_EVENTS.map((ev) => {
            const booked = bookedEventIds.includes(ev.id);
            const activeSlot = selectedSlots[ev.id] || ev.slots[0];
            return (
              <div
                key={ev.id}
                className="rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                  <div>
                    <h2 className="text-xl font-bold tracking-tight">{ev.title}</h2>
                    <p className="text-xs text-neutral-500 mt-0.5">{ev.subtitle}</p>
                  </div>
                  <div className="flex flex-col sm:items-end gap-1 text-xs text-neutral-500">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {ev.date}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" />
                      {ev.location}
                    </span>
                  </div>
                </div>

                <div className="mb-5">
                  <p className="text-xs text-neutral-500 mb-2">选择时段</p>
                  <div className="flex flex-wrap gap-2">
                    {ev.slots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => dispatch(selectExperienceSlot({ eventId: ev.id, slot }))}
                        className={`px-3.5 py-2 rounded-lg text-xs font-medium tabular-nums border transition-colors cursor-pointer ${
                          activeSlot === slot
                            ? 'bg-neutral-950 text-white border-neutral-950 dark:bg-white dark:text-neutral-950 dark:border-white'
                            : 'border-neutral-200 dark:border-neutral-700 hover:border-neutral-400'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleBook(ev)}
                  className="w-full sm:w-auto px-6 h-11 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  {booked ? (
                    <>
                      <Check className="w-4 h-4" strokeWidth={2.5} />
                      已预约（{activeSlot}）
                    </>
                  ) : (
                    <>
                      立即预约场次
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/spaces/partnership"
            className="text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white hover:underline"
          >
            前往下一站：PARTNERSHIP →
          </Link>
        </div>
      </main>
    </div>
  );
}
