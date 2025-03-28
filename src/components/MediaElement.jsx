import { createStyles } from '@mantine/styles';
import { Rnd } from 'react-rnd';
import { useEffect, useRef, } from 'react';

const useStyles = createStyles((theme) => ({
  mediaContainer: {
    position: 'absolute',
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: (props) =>
      props.isSelected ? `2px solid ${theme.colors.brand[6]}` : '1px solid transparent',
    '&:hover': {
      border: `1px solid ${theme.colors.gray[4]}`,
    },
  },
  media: {
    maxWidth: '100%',
    maxHeight: '100%',
  },
}));

export default function MediaElement({
  element, isSelected, onSelect,
  onUpdate, isPlaying, currenTime,
}) {
  const { classes } = useStyles({ isSelected });
  const videoRef = useRef(null);

  const isVisible = currenTime >= element.startTime && currenTime < element.endTime;

  useEffect(() => {
    if (element.type !== 'video' || !videoRef.current) return;

    if (isVisible && isPlaying) {
      const videoCurrentTime = currenTime - element.startTime;
      videoRef.current.currenTime = videoCurrentTime;
      videoRef.current.play().catch(e => console.log('Autoplay prevented:', e));
    }else {
      videoRef.current.pause();
    }
  }, [isVisible, isPlaying, currenTime, element.type]);

  const handleDragStop = (e, d) => {
    onUpdate({ x: d.x, y: d.y });
  };

  const handleResizeStop = (e, direction, ref, delta, position) => {
    onUpdate({
      width: parseInt(ref.style.width, 10),
      height: parseInt(ref.style.height, 10),
      ...position,
    });
  };

  if (!isVisible) return null;

  return (
    <Rnd position={{ x: element.x, y: element.y }} size={{ width: element.width, height: element.height }}
      onDragStop={handleDragStop} onResizeStop={handleResizeStop} onClick={onSelect} bounds="parent"
      style={{ zIndex: element.zIndex }}
      className={classes.mediaContainer}
      resizeHandleClasses={{
        bottomRight: 'resize-handle',
      }}
    >
      {element.type === 'image' ? (
        <img src={element.src} alt="Media" className={classes.media} />
      ) : (
        <video ref={videoRef} src={element.src} className={classes.media} playsInline preload="metadata"
        />
      )}
    </Rnd>
  );
}