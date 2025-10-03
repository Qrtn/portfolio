import 'water.css/out/light.css'

import { Link } from 'gatsby'
import { StaticImage } from 'gatsby-plugin-image'
import React from 'react'
import styled from 'styled-components'

import { FontStyle } from '../components/Font'
import SEO from '../components/SEO'
// import FallingFruitLogo from '../images/falling_fruit_logo.png'

const Links = styled.ul`
  margin: 0;
  padding: 0;

  li {
    display: inline-block;
    margin-left: 0;
    margin-right: 20px;

    a::before {
      content: none !important;
    }
  }
`

const AnchorWithoutIcon = styled.a`
  &::before {
    content: none !important;
  }
`

/*
const FallingFruit = () => (
  <img
    height={20}
    width={20}
    src={FallingFruitLogo}
    alt="Falling Fruit logo"
    style={{ marginLeft: 2, verticalAlign: -3 }}
  />
)
*/

const IndexPage = () => (
  <>
    <FontStyle />
    <SEO title="Home" />
    <header>
      <StaticImage
        src="../../photos/me/035 san francisco.jpg"
        alt="Jeffrey in San Francisco"
        title="San Francisco, CA"
        width={400}
      />
      <h2>Jeffrey Tang</h2>
    </header>
    <main>
      <p>
        Currently an engineer at <a href="https://brain.co">Brain Co.</a> in San
        Francisco. We build AI products for governments and large enterprises.
      </p>
      <p>
        We&apos;re hiring fast since we have too many products to ship.{' '}
        <AnchorWithoutIcon href="mailto:me@jeffreytang.com">
          Come join us!
        </AnchorWithoutIcon>
      </p>
      <p>
        Previously worked at various tech startups (fintech, healthcare, politics) and in finance, studied computer science at
        UIUC, and built open-source software for non-profits.
      </p>
    </main>
    <footer>
      <Links>
        <li>
          <a href="/Jeffrey_Tang_Resume.pdf">Resume</a>
        </li>
        <li>
          <a href="https://github.com/Qrtn">GitHub</a>
        </li>
        <li>
          <a href="https://www.linkedin.com/in/jeffrey-tang/">LinkedIn</a>
        </li>
        <li>
          <a href="mailto:me@jeffreytang.com" title="Feel free to reach out!">
            Email
          </a>
        </li>
        <li>
          <Link to="/photos">
            Photos
          </Link>
        </li>
      </Links>
    </footer>
  </>
)

export default IndexPage
