const RotationInfo = ({ type }) => {
  if (!type) return null;

  return (
    <div className="rotation-box">
      Rotation Applied: {type}
    </div>
  );
};

export default RotationInfo;
