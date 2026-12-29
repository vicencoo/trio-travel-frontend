import { Modal } from '../modal';
import type { ShareModalPropes } from './types';
import { socials } from '@/constants/socials';
import { useShareModal } from './useShareModal';
import { Check } from '@/icons';

export const ShareModal = ({ isOpen, close, path }: ShareModalPropes) => {
  const { handleIsCopied, isCopied } = useShareModal();
  const shareText = 'Shiko këtë njoftim';

  return (
    <Modal
      isOpen={isOpen}
      onClose={close}
      width='w-[92vw] max-w-lg'
      bgColor='bg-ivory'
      padding='px-6 py-7 md:px-8'
      closeIcon
    >
      <div className='flex w-full flex-col gap-6 font-body text-ink'>
        <div className='flex flex-col gap-2 pr-6'>
          <span className='eyebrow'>Shpërndaje</span>
          <h2 className='font-display text-2xl font-medium'>
            Shpërndani njoftimin me një mik
          </h2>
        </div>

        <div className='flex w-full gap-4 overflow-x-auto pb-2 hide-scrollbar'>
          {socials.map((social) => (
            <div className='flex flex-col items-center gap-2' key={social.label}>
              <button
                type='button'
                aria-label={social.label}
                className={`flex h-14 w-14 min-w-14 items-center justify-center rounded-full transition-transform duration-200 hover:-translate-y-0.5 ${social.style}`}
                onClick={() =>
                  window.open(
                    social.path(shareText, path),
                    '_blank',
                    'noopener,noreferrer',
                  )
                }
              >
                <social.icon />
              </button>
              <span className='text-xs font-semibold text-ink-600'>
                {social.label}
              </span>
            </div>
          ))}
        </div>

        <div className='flex w-full items-center gap-2 rounded-full bg-white p-1.5 pl-5 ring-1 ring-ink/10'>
          <span className='min-w-0 flex-1 truncate text-sm text-ink-600'>
            {path}
          </span>
          <button
            type='button'
            className={`btn btn-sm ${isCopied ? 'bg-emerald-600 text-white' : 'btn-dark'}`}
            onClick={() => {
              navigator.clipboard.writeText(path);
              handleIsCopied();
            }}
          >
            {isCopied ? (
              <>
                <Check size={15} />
                Kopjuar!
              </>
            ) : (
              'Kopjo Link'
            )}
          </button>
        </div>
      </div>
    </Modal>
  );
};
