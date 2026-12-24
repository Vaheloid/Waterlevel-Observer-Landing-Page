import { Box, Flex, Image } from "@chakra-ui/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import logoFacie from "../imports/logo-facie.png";
import logoMainProject from "../imports/main_project-logo.svg";

export default function PartnerCards({ centered = false, large = false }: { centered?: boolean; large?: boolean }) {
  return (
            <Flex alignItems="center" justifyContent={centered ? "center" : "flex-start"} flexWrap="wrap" gap={large ? 4 : 3}>
              <a href="#" style={{ textDecoration: "none", width: "fit-content" }}>
                <Box
                  display="inline-flex"
                  alignItems="center"
                  justifyContent="center"
                  p={large ? 4 : 3}
                  borderRadius="xl"
                  transition="all 0.2s"
                  _hover={{ transform: "scale(1.05)" }}
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    backdropFilter: "blur(12px)",
                    WebkitBackdropFilter: "blur(12px)",
                  }}
                >
                  <ImageWithFallback
                    src={logoFacie}
                    alt="Facie — партнёр системы мониторинга"
                    style={{ 
                      height: large ? "48px" : "32px",
                      width: "auto",
                      objectFit: "contain",
                      filter: "brightness(0.9) contrast(1.05)" 
                    }}
                  />
                </Box>
              </a>
              <Box
                display="inline-flex"
                alignItems="center"
                justifyContent="center"
                p={large ? 4 : 3}
                borderRadius="xl"
                transition="all 0.2s"
                _hover={{ transform: "scale(1.05)" }}
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  backdropFilter: "blur(12px)",
                  WebkitBackdropFilter: "blur(12px)",
                }}
              >
                <Image
                  src={logoMainProject}
                  alt="Платформа университетского технологического предпринимательства"
                  w={large ? "99px" : "66px"}
                  h={large ? "48px" : "32px"}
                  objectFit="contain"
                  transform="scale(1.25)"
                />
              </Box>
            </Flex>
  );
}
