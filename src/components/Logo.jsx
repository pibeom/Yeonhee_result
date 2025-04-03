import React from 'react';
import PropTypes from 'prop-types';
import { Link as ReactRouterLink } from 'react-router-dom';

/**
 * Primary UI component for user interaction
 */

export const Logo = ({ width, height, path }) => {
  return (
    <ReactRouterLink to={'/Intro'}>
      <image width={width} height={height} path={path} />
    </ReactRouterLink>
  );
};

Logo.propTypes = {
  width: PropTypes.number,
  height: PropTypes.number,
  path: PropTypes.string.isRequired,
};

Logo.defaultProps = {
  width: 151,
  height: 166,
};
