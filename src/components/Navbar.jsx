import { Button, Text, Box, Group, Badge } from '@mantine/core';
import { createStyles } from '@mantine/styles';
import { IconPlayerPlay, IconPlayerPause, IconBrandVimeo, IconUpload } from '@tabler/icons-react';
import { motion } from 'framer-motion';

const useStyles = createStyles((theme) => ({
  navbar: {
    height: 68,
    padding: '0 28px',
    borderBottom: `1px solid ${theme.colors.gray[2]}`,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.03)',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    color: '#228be6',
    fontWeight: 600,
    fontSize: 18,
    letterSpacing: -0.8,
    fontFamily: '-apple-system, BlinkMacSystemFont, sans-serif',
  },
  controls: {
    display: 'flex',
    alignItems: 'center',
    gap: 24,
  },
  timeDisplay: {
    fontFamily: '"SF Mono", "Roboto Mono", monospace',
    fontSize: 16,
    fontWeight: 600,
    color: theme.colors.gray[8],
    backgroundColor: theme.fn.rgba(theme.colors.blue[0], 0.2),
    padding: '8px 16px',
    borderRadius: 8,
    border: `1px solid ${theme.fn.rgba(theme.colors.blue[2], 0.3)}`,
    boxShadow: theme.shadows.sm,
    minWidth: 100,
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  playButton: {
    background: `linear-gradient(135deg, ${theme.colors.blue[6]} 0%, ${theme.colors.cyan[5]} 100%)`,
    color: 'white',
    padding: '0 20px',
    height: 42,
    borderRadius: 10,
    border: 'none',
    boxShadow: '0 4px 12px rgba(34, 139, 230, 0.3)',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 6px 16px rgba(34, 139, 230, 0.4)',
      background: `linear-gradient(135deg, ${theme.colors.blue[7]} 0%, ${theme.colors.cyan[6]} 100%)`,
    },
  },
  doneButton: {
    background: `linear-gradient(135deg, ${theme.colors.grape[6]} 0%, ${theme.colors.violet[5]} 100%)`,
    color: 'white',
    padding: '0 20px',
    height: 42,
    borderRadius: 10,
    border: 'none',
    boxShadow: '0 4px 12px rgba(102, 51, 153, 0.3)',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 6px 16px rgba(102, 51, 153, 0.4)',
      background: `linear-gradient(135deg, ${theme.colors.grape[7]} 0%, ${theme.colors.violet[6]} 100%)`,
    },
  }
}));

export default function Navbar({ isPlaying, onPlayPause, currentTime }) {
  const { classes } = useStyles();

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    const ms = Math.floor((seconds % 1) * 10);
    return `${mins}:${secs.toString().padStart(2, '0')}.${ms}`;
  };

  return (
    <Box className={classes.navbar}>
      <Group spacing={8} className={classes.logo}>
        <IconBrandVimeo size={28} />
        <Text>VEED.IO</Text>
      </Group>

      <Group className={classes.controls} spacing={24}>
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Text className={classes.timeDisplay}>
            {formatTime(currentTime)}
          </Text>
        </motion.div>

        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button
            leftSection={
              isPlaying ? (
                <IconPlayerPause size={20} className={classes.icon} />
              ) : (
                <IconPlayerPlay size={20} className={classes.icon} />
              )
            }
            onClick={onPlayPause}
            size="lg"
            className={classes.playButton}
          >
            {isPlaying ? 'Pause' : 'Play'}
          </Button>
        </motion.div>

        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button size="lg" className={classes.doneButton}>
            Done
          </Button>
        </motion.div>
      </Group>
    </Box>
  );
}