import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Header from '../components/Header';
import { Box, Heading, Image, Skeleton, Link } from '@chakra-ui/react';
import ContactInformation from '../components/ContactInformation';
import { useTranslation } from 'react-i18next';

function Contact() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [showText, setShowText] = useState(false);

  useEffect(() => {
    if (inView) {
      const timer = setTimeout(() => {
        setShowText(true);
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [inView]);
  const { t } = useTranslation();
  return (
    <>
      <Header />
      <Box maxW='container.lg' mx='auto'>
      <Box id='contact' p={5}>
        <Heading as='h2' size='xl' mb='5' mt='15' ml='5'>
          {t('contact.contact')}
        </Heading>
      </Box>
      <Box ml='5' mt='5' mr='5'>
        <ContactInformation />
      </Box>
      <Box p={{ base: '10', md: '10' }} position='relative'>
        <Link
          href='https://maps.app.goo.gl/MUBWEcamoc2KRT3c9'
          target='_blank'
        >
          <div ref={ref}>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
              transition={{ duration: 1 }}
            >
              <Image
                borderRadius='md'
                _hover={{ transform: "scale(1.02)" }}
                transition="all 0.2s ease-in-out"
                src='../images/mapaZdrowa.png'
                alt='Mapa'
                fallback={<Skeleton />}
                objectFit='cover'
                maxH={{ base: 'auto', md: '700' }}
                width={{ md: '100%' }}
                boxShadow='xl'
                rounded='20'
              />
            </motion.div>
            {showText && (
              <Box position='absolute' top='50px' left='50px' bg='white' p={2} borderRadius='md' boxShadow='lg' rounded='20'>
                {t('contact.open_map')}
              </Box>
            )}
          </div>
        </Link>
      </Box>
      </Box>
    </>
  );
}

export default Contact;
