import { createStyles } from '@mantine/styles';
import MediaElement from './MediaElement';
import { useRef } from 'react';
import { Box, Text } from '@mantine/core';

const useStyles = createStyles((theme) => ({
  canvas: {
    flex: 1,
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: '#000',
    border: '1px solid #333',
    borderRadius: '8px',
    margin: '16px'
  },
  emptyState: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    textAlign: 'center',
    color: theme.colors.gray[2],
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    padding: '24px',
    borderRadius: '8px',
    border: '1px solid #333',
    maxWidth: '400px'
  },
  dropMessage: {
    fontSize: '18px',
    fontWeight: 500,
    marginBottom: '8px',
    color: '#fff'
  },
  supportedFormats: {
    fontSize: '14px',
    color: theme.colors.gray[4]
  }
}));

export default function Canvas({
  mediaElements, selectedElement, onSelectElement,
  onUpdateElement, currentTime, isPlaying,
}) {
  const { classes } = useStyles();
  const canvasRef = useRef(null);

  return (
    <Box className={classes.canvas} ref={canvasRef}>
        {mediaElements.length === 0 ? (
            <Box className={classes.emptyState}>
                <Text className={classes.dropMessage}>Upload media here from the left panel</Text>
                <Text className={classes.supportedFormats}>Supported formats: MP4, WebW, PNG, JPG</Text>
            </Box>
        ) : (
            mediaElements.map((element) => {
                const isVisible = element.type === 'image' || (currentTime >= element.startTime && currentTime <= element.endTime);

                return (
                    <MediaElement key={element.id} element={element} isVisible={isVisible} isPlaying={isPlaying} currenTime={currentTime} isSelected={selectedElement === element.id} 
                    onSelect={() => onSelectElement(element.id)} onUpdate={(updates) => onUpdateElement(element.id, updates)} canvasRef={canvasRef} />
                );
            })
        )}
    </Box>
  );
}