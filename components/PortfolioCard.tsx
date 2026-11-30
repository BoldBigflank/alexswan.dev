import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Chip from '@mui/material/Chip';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Image from 'next/image';
import React from 'react';

type PortfolioImage = {
  src: string;
  alt: string;
};

export type PortfolioMedia =
  | { type: 'youtube'; id: string }
  | { type: 'video'; src: string }
  | { type: 'image'; images: PortfolioImage[]; playdate?: boolean };

export type PortfolioItem = {
  title: string;
  url: string;
  subtitle?: React.ReactNode;
  platform: string;
  framework: { name: string; url: string };
  media: PortfolioMedia;
  description: React.ReactNode;
  note?: string;
};

const PortfolioCardMedia = ({
  media,
  title,
}: {
  media: PortfolioMedia;
  title: string;
}): React.JSX.Element => {
  switch (media.type) {
    case 'youtube':
      return (
        <CardMedia
          component="iframe"
          src={`https://www.youtube-nocookie.com/embed/${media.id}`}
          title={`${title} video`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          sx={{ width: '100%', height: '100%', border: 0 }}
        />
      );
    case 'video':
      return (
        <CardMedia
          component="video"
          src={media.src}
          controls
          loop
          sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      );
    case 'image':
      return (
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 1,
            width: '100%',
            height: '100%',
            p: media.playdate ? 2 : 0,
            bgcolor: media.playdate ? '#ffb738' : 'transparent',
          }}
        >
          {media.images.map((image) => (
            <Box
              key={image.src}
              sx={{ position: 'relative', flex: 1, height: '100%' }}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 900px) 100vw, 500px"
                style={{ objectFit: media.playdate ? 'contain' : 'cover' }}
              />
            </Box>
          ))}
        </Box>
      );
  }
};

const PortfolioCard = ({
  item,
}: {
  item: PortfolioItem;
}): React.JSX.Element => {
  return (
    <Card
      variant="outlined"
      sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}
    >
      <Box sx={{ aspectRatio: '16/9', bgcolor: 'black', overflow: 'hidden' }}>
        <PortfolioCardMedia media={item.media} title={item.title} />
      </Box>
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h6" component="h2" gutterBottom>
          <Link
            href={item.url}
            target="_blank"
            rel="noreferrer"
            underline="hover"
            color="inherit"
          >
            {item.title}
          </Link>
        </Typography>
        {item.subtitle && (
          <Typography variant="body2" sx={{ fontWeight: 700 }} gutterBottom>
            {item.subtitle}
          </Typography>
        )}
        <Stack direction="row" spacing={1} sx={{ my: 1.5 }}>
          <Chip label={item.platform} size="small" />
          <Chip
            label={item.framework.name}
            size="small"
            variant="outlined"
            component="a"
            href={item.framework.url}
            target="_blank"
            rel="noreferrer"
            clickable
          />
        </Stack>
        <Typography variant="body2" component="div" color="text.secondary">
          {item.description}
        </Typography>
        {item.note && (
          <Typography
            variant="caption"
            component="p"
            color="text.secondary"
            sx={{ mt: 1.5 }}
          >
            <strong>Note:</strong> {item.note}
          </Typography>
        )}
      </CardContent>
      <CardActions>
        <Button size="small" href={item.url} target="_blank" rel="noreferrer">
          Play / View
        </Button>
      </CardActions>
    </Card>
  );
};

export default PortfolioCard;
