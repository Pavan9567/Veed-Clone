import { useState, useRef, useEffect } from 'react';
import { Box } from '@mantine/core';
import { createStyles } from '@mantine/styles';
import Navbar from '../components/Navbar';
import LeftMenu from '../components/LeftMenu';
import Canvas from '../components/Canvas';
import Timeline from '../components/Timeline';

const useStyles = createStyles((theme) => ({
  editorContainer: {
    display: 'flex',
    flexDirection: 'column',
    height: '100vh',
    overflow: 'hidden',
  },
  contentContainer: {
    display: 'flex',
    flex: 1,
    overflow: 'hidden',
  },
  mainContent: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
}));

export default function EditorPage() {
  const { classes } = useStyles();
  const [mediaElements, setMediaElements] = useState([]);
  const [selectedElement, setSelectedElement] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const timerRef = useRef(null);

  // Handle play/pause activity
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setCurrentTime(prev => {
          const maxTime = Math.max(...mediaElements.map(el => el.endTime || 0));
          
          if (prev >= maxTime) {
            setIsPlaying(false);
            return maxTime;
          }
          return prev + 0.1;
        });
      }, 100);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [isPlaying, mediaElements]);

  const handleAddMedia = (file) => {
    const newElement = {
      id: Date.now().toString(),
      type: file.type.startsWith('video') ? 'video' : 'image',
      src: URL.createObjectURL(file),
      x: 100, y: 100, width: 300, height: 200,
      startTime: 0, endTime: 10, zIndex: mediaElements.length,
    };
    setMediaElements([...mediaElements, newElement]);
    setSelectedElement(newElement.id);
  };

  const handleUpdateElement = (id, updates) => {
    setMediaElements(
      mediaElements.map((el) => (el.id === id ? { ...el, ...updates } : el))
    );
  };

  const handleSelectElement = (id) => {
    setSelectedElement(id);
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
    if (!isPlaying && currentTime >= Math.max(...mediaElements.map(el => el.endTime || 0))) {
      setCurrentTime(0);
    }
  };

  const selectedElementData = mediaElements.find(el => el.id === selectedElement) || null;

  return (
    <Box className={classes.editorContainer}>
      <Navbar onPlayPause={handlePlayPause} isPlaying={isPlaying} currentTime={currentTime} />
      <Box className={classes.contentContainer}>
        <LeftMenu selectedElement={selectedElementData} onUpdateElement={handleUpdateElement} onAddMedia={handleAddMedia} />
        <Box className={classes.mainContent}>
          <Canvas mediaElements={mediaElements} selectedElement={selectedElement} onSelectElement={handleSelectElement}
            onUpdateElement={handleUpdateElement} currentTime={currentTime} isPlaying={isPlaying} />
          <Timeline mediaElements={mediaElements} currentTime={currentTime}
            onSeek={(time) => {
              setCurrentTime(time);
              if (isPlaying) {
                setIsPlaying(false);
              }
            }}
          />
        </Box>
      </Box>
    </Box>
  );
}