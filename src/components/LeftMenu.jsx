import { Stack, TextInput, Group, Text, Paper, Divider, Title } from '@mantine/core';
import { createStyles } from '@mantine/styles';
import { Dropzone, IMAGE_MIME_TYPE } from '@mantine/dropzone';
import { IconPhoto, IconVideo, IconResize, IconClock,IconArrowsMove } from '@tabler/icons-react';

const VIDEO_MIME_TYPE = [
    'video/mp4', 'video/webm', 'video/quicktime', 'video/x-msvideo', 'video/x-ms-wmv', 'video/x-matroska',
]

const MEDIA_MIME_TYPES = [...IMAGE_MIME_TYPE, ...VIDEO_MIME_TYPE];

const useStyles = createStyles((theme) => ({
  menu: {
    width: 320,
    height: '100%',
    borderRight: `1px solid ${theme.colors.gray[2]}`,
    backgroundColor: theme.colors.gray[0],
    padding: '20px 16px',
    overflowY: 'auto',
  },
  dropzone: {
    border: `2px dashed ${theme.colors.blue[4]}`,
    borderRadius: 12,
    padding: 24,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    background: theme.white,
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    boxShadow: theme.shadows.sm,
    '&:hover': {
      background: theme.colors.blue[0],
      borderColor: theme.colors.blue[5],
      transform: 'translateY(-1px)',
    },
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: 700,
    color: theme.colors.gray[6],
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    margin: 16,
  },
  propertyGroup: {
    marginBottom: 20,
  },
  propertyLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    margin: 12,
    fontSize: 13,
    fontWeight: 600,
    color: theme.colors.gray[7],
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: 500,
    color: theme.colors.gray[6],
    marginBottom: 4,
  },
  timeBadge: {
    backgroundColor: theme.colors.blue[1],
    color: theme.colors.blue[7],
    fontWeight: 600,
  },
  propertyCard: {
    backgroundColor: theme.white,
    border: `1px solid ${theme.colors.gray[3]}`,
    borderRadius: 14,
    boxShadow: theme.shadows.xs,
  },
}));

export default function LeftMenu({ selectedElement, onUpdateElement, onAddMedia }) {
  const { classes } = useStyles();

  const handleDrop = (files) => {
    if (files.length > 0) {
      onAddMedia(files[0]);
    }
  };

  const handleDimensionChange = (field, value) => {
    if (selectedElement) {
      const numValue = parseFloat(value) || 0;
      onUpdateElement(selectedElement.id, { [field]: numValue });
    }
  };

  const handleTimeChange = (field, value) => {
    if (selectedElement) {
      const numValue = parseFloat(value) || 0;
      const updates = { [field]: numValue };

      if (field === 'startTime' && numValue > selectedElement.endTime) {
        updates.endTime = numValue + (selectedElement.endTime - selectedElement.startTime);
      }

      onUpdateElement(selectedElement.id, updates);
    }
  };


  return (
    <div className={classes.menu}>
      <Stack spacing="lg">
        <Group position="apart">
          <Title order={4} className={classes.sectionTitle}>Media Library</Title>
        </Group>

        <Dropzone onDrop={handleDrop} accept={MEDIA_MIME_TYPES} maxSize={100 * 1024 ** 2} maxFiles={1} className={classes.dropzone}>
          <Group position="center" spacing="xs" style={{ pointerEvents: 'none' }}>
            <IconPhoto size={28} color="#4dabf7" strokeWidth={1.5} />
            <IconVideo size={28} color="#4dabf7" strokeWidth={1.5} />
            <Text size="sm" align="center" weight={500}>
              + Add media to this project
            </Text>
          </Group>
        </Dropzone>

        {selectedElement && (
          <>
            <Divider my="xs" />
            
            <Stack spacing="md">
              <Title order={4} className={classes.sectionTitle}>Properties</Title>
              
              <Paper className={classes.propertyCard} p="lg">
                <Stack spacing="md">
                  <div className={classes.propertyGroup}>
                    <Text className={classes.propertyLabel}>
                      <IconResize size={18} strokeWidth={1.8} /> Dimensions
                    </Text>
                    <Group grow>
                      <TextInput label="Width" value={selectedElement.width} onChange={(e) => handleDimensionChange('width', e.target.value)}
                        style={{ margin: 12}} type="number" min="10" size="sm" classNames={{ label: classes.inputLabel }} />

                      <TextInput label="Height" value={selectedElement.height} onChange={(e) => handleDimensionChange('height', e.target.value)}
                        style={{ margin: 12}} type="number" min="10" size="sm" classNames={{ label: classes.inputLabel }} />
                    </Group>
                  </div>

                  <Divider variant="dashed" />

                  <div className={classes.propertyGroup}>
                    <Text className={classes.propertyLabel}>
                      <IconArrowsMove size={18} strokeWidth={1.8} /> Position
                    </Text>
                    <Group grow>
                      <TextInput label="X" value={selectedElement.x} onChange={(e) => handleDimensionChange('x', e.target.value)}
                        style={{ margin: 12}} type="number" size="sm" classNames={{ label: classes.inputLabel }} />

                      <TextInput label="Y" value={selectedElement.y} onChange={(e) => handleDimensionChange('y', e.target.value)}
                        style={{ margin: 12}} type="number" size="sm" classNames={{ label: classes.inputLabel }} />
                    </Group>
                  </div>

                  <Divider variant="dashed" />

                  <div className={classes.propertyGroup}>
                    <Text className={classes.propertyLabel}>
                      <IconClock size={18} strokeWidth={1.8} /> Timeline
                    </Text>
                    <Group grow>
                      <TextInput label="Start (sec)" value={selectedElement.startTime} onChange={(e) => handleTimeChange('startTime', e.target.value)}
                        style={{ margin: 12}} type="number" min="0" step="0.1" size="sm" classNames={{ label: classes.inputLabel }} />

                      <TextInput label="End (sec)" value={selectedElement.endTime} onChange={(e) => handleTimeChange('endTime', e.target.value)}
                        style={{ margin: 12}} type="number" min={selectedElement.startTime + 0.1} step="0.1" size="sm" classNames={{ label: classes.inputLabel }} />
                    </Group>
                  </div>
                </Stack>
              </Paper>
            </Stack>
          </>
        )}
      </Stack>
    </div>
  );
}