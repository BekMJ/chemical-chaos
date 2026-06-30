import { ExitButton } from '../components/Controls';
import { useGame } from '../context/GameContext';
import type { Brightness, Language, Volume } from '../types';

async function resizePhoto(file: File) {
  const bitmap = await createImageBitmap(file); const longest = Math.max(bitmap.width, bitmap.height); const scale = Math.min(1, 640 / longest);
  const canvas = document.createElement('canvas'); canvas.width = Math.round(bitmap.width * scale); canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d')?.drawImage(bitmap, 0, 0, canvas.width, canvas.height); bitmap.close();
  return canvas.toDataURL('image/jpeg', .82);
}

export function InfoPage() {
  const { creatorPhotos, navigate, settings, setBrightness, setCreatorPhoto, setLanguage, setVolume, t } = useGame();
  const choosePhoto = async (index: 0 | 1, file?: File) => { if (!file) return; try { setCreatorPhoto(index, await resizePhoto(file)); } catch { /* Unsupported images leave the existing photo intact. */ } };
  return <main className="screen info-screen"><ExitButton onClick={() => navigate('start')} label={t('back')} />
    <section className="creators-column"><h2>{t('creators')}</h2>{([0,1] as const).map(index => <div className="creator" key={index}>{creatorPhotos[index] ? <div className={`portrait ${index ? 'second' : ''}`}><img src={creatorPhotos[index]!} alt={`Creator ${index + 1}`} /></div> : <label className={`portrait ${index ? 'second' : ''}`}><span /><input type="file" accept="image/*" onChange={event => void choosePhoto(index,event.target.files?.[0])} /><b>{t('addPhoto')}</b></label>}<textarea defaultValue={t(index ? 'creatorTwo' : 'creatorOne')} aria-label={`Creator ${index + 1} biography`} /></div>)}</section>
    <section className="settings-column"><h2>{t('settings')}</h2><label><span>{t('language')}</span><select className="yellow" value={settings.language} onChange={e=>setLanguage(e.target.value as Language)}><option value="en">{t('english')}</option><option value="es">{t('spanish')}</option><option value="zh">{t('chinese')}</option><option value="fr">{t('french')}</option><option value="de">{t('german')}</option><option value="ko">{t('korean')}</option></select></label>
      <label><span>{t('audio')}</span><select className="green" value={settings.volume} onChange={e=>setVolume(e.target.value as Volume)}><option value="quiet">{t('quiet')}</option><option value="moderate">{t('moderate')}</option><option value="loud">{t('loud')}</option></select></label>
      <label><span>{t('brightness')}</span><select className="orange" value={settings.brightness} onChange={e=>setBrightness(e.target.value as Brightness)}><option value="faint">{t('faint')}</option><option value="normal">{t('normal')}</option><option value="bright">{t('bright')}</option></select></label></section>
  </main>;
}
