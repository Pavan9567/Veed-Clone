import { Text, Box } from '@mantine/core';
import { createStyles } from '@mantine/styles';
import { useRef } from 'react';

const useStyles = createStyles((theme) => ({
  timeline: {
    height: 100,
    backgroundColor: '#fff',
    borderTop: `1px solid ${theme.colors.gray[2]}`,
    padding: '0 16px',
    overflowX: 'auto',
    position: 'relative',
    boxShadow: '0 -2px 10px rgba(0, 0, 0, 0.05)'
  },
  trackContainer: {
    height: '100%',
    position: 'relative',
    paddingTop: 16
  },
  track: {
    height: 40,
    backgroundColor: theme.colors.gray[3],
    borderRadius: 6,
    position: 'relative',
    marginTop: 8,
    boxShadow: 'inset 0 1px 3px rgba(0, 0, 0, 0.1)'
  },
  mediaClip: {
    position: 'absolute',
    height: '100%',
    borderRadius: 4,
    cursor: 'pointer',
    border: '1px solid white',
    zIndex: 1
  },
  playhead: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 2,
    backgroundColor: theme.colors.red[6],
    zIndex: 10,
    '&::after': {
        content: '""',
        position: 'absolute',
        top: -4,
        left: -3,
        width: 8,
        height: 8,
        borderRadius: '50%',
        backgroundColor: theme.colors.red[6],
    },
  },
  timeMarker: {
    position: 'absolute',
    bottom: 0,
    height: 6,
    width: 1,
    zIndex: 3,
    backgroundColor: theme.colors.dark[4],
    '&:nth-of-type(5n)': {
      height: 10
    }
  },
  timeLabel: {
    position: 'absolute',
    bottom: 12,
    fontSize: 15,
    color: '#1a1b1e',
    transform: 'translateX(-50%)',
    fontFamily: 'monospace',
    userSelect: 'none',
    zIndex: 3
  }
}));

export default function Timeline({ mediaElements, currentTime, onSeek }) {
  const { classes } = useStyles();
  const timelineRef = useRef(null);
  const maxDuration = Math.max(...mediaElements.map((el) => el.endTime || 0), 10);

  const handleTimelineClick = (e) => {
    if (timelineRef.current) {
      const rect = timelineRef.current.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const percentage = clickX / rect.width;
      const time = percentage * maxDuration;
      onSeek(time);
    }
  };

  const timeMarkers = [];
  for (let i = 0; i <= maxDuration; i++) {
    timeMarkers.push(
        <div key={`marker-${i}`} className={classes.timeMarker} style={{ left: `${(i / maxDuration) * 100}%` }}>
            {i % 5 === 0 && (
                <Text className={classes.timeLabel} style={{ left: `${(i / maxDuration) * 100}%` }}>{i}s</Text>
            )}
        </div>
    );
  }

  return (
    <Box className={classes.timeline} onClick={handleTimelineClick} ref={timelineRef}>
      <Box className={classes.trackContainer}>
        <Box className={classes.track}>
          {timeMarkers}
          {mediaElements.map((element) => {
            const left = (element.startTime / maxDuration) * 100;
            const width = ((element.endTime - element.startTime) / maxDuration) * 100;
            return (
              <Box key={element.id} className={classes.mediaClip} style={{ left: `${left}%`, width: `${width}%`, backgroundColor: element.type === 'video' ? '#4dabf7' : '#69db7c' }} />
            );
          })}
          <Box className={classes.playhead} style={{ left: `${(currentTime / maxDuration ) * 100}%` }} />
        </Box>
      </Box>
    </Box>
  );
}